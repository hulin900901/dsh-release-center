import json
import sqlite3
import uuid
from contextlib import contextmanager
from datetime import datetime, timezone
from pathlib import Path


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat()


class Database:
    def __init__(self, path: Path):
        self.path = path
        path.parent.mkdir(parents=True, exist_ok=True)
        self._init_schema()

    @contextmanager
    def connect(self):
        conn = sqlite3.connect(self.path, timeout=30)
        conn.row_factory = sqlite3.Row
        conn.execute("PRAGMA foreign_keys = ON")
        try:
            yield conn
            conn.commit()
        except Exception:
            conn.rollback()
            raise
        finally:
            conn.close()

    def _init_schema(self) -> None:
        with self.connect() as conn:
            conn.execute("PRAGMA journal_mode = WAL")
            conn.executescript(
                """
                CREATE TABLE IF NOT EXISTS build_tasks (
                    id TEXT PRIMARY KEY,
                    environment TEXT NOT NULL,
                    status TEXT NOT NULL,
                    note TEXT NOT NULL DEFAULT '',
                    config_json TEXT NOT NULL,
                    plan_json TEXT NOT NULL,
                    command_text TEXT NOT NULL,
                    log_path TEXT NOT NULL,
                    artifact_dir TEXT NOT NULL,
                    error TEXT NOT NULL DEFAULT '',
                    created_by TEXT NOT NULL,
                    created_at TEXT NOT NULL,
                    started_at TEXT,
                    finished_at TEXT
                );
                CREATE INDEX IF NOT EXISTS idx_build_tasks_created ON build_tasks(created_at DESC);

                CREATE TABLE IF NOT EXISTS artifacts (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    task_id TEXT NOT NULL REFERENCES build_tasks(id) ON DELETE CASCADE,
                    kind TEXT NOT NULL,
                    filename TEXT NOT NULL,
                    relative_path TEXT NOT NULL,
                    size INTEGER NOT NULL,
                    sha256 TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );
                CREATE INDEX IF NOT EXISTS idx_artifacts_task ON artifacts(task_id);

                CREATE TABLE IF NOT EXISTS audit_log (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    actor TEXT NOT NULL,
                    action TEXT NOT NULL,
                    detail TEXT NOT NULL,
                    created_at TEXT NOT NULL
                );
                """
            )

    @staticmethod
    def _task_dict(row: sqlite3.Row) -> dict:
        item = dict(row)
        item["config"] = json.loads(item.pop("config_json"))
        item["plan"] = json.loads(item.pop("plan_json"))
        return item

    def create_task(self, data: dict) -> None:
        with self.connect() as conn:
            conn.execute(
                """INSERT INTO build_tasks
                (id, environment, status, note, config_json, plan_json, command_text, log_path,
                 artifact_dir, error, created_by, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, '', ?, ?)""",
                (
                    data["id"], data["environment"], data["status"], data.get("note", ""),
                    json.dumps(data["config"], ensure_ascii=False),
                    json.dumps(data["plan"], ensure_ascii=False),
                    data["command_text"], data["log_path"], data["artifact_dir"],
                    data["created_by"], data["created_at"],
                ),
            )

    def update_task(self, task_id: str, **fields) -> None:
        allowed = {
            "status", "error", "started_at", "finished_at", "command_text", "plan_json"
        }
        unknown = set(fields) - allowed
        if unknown:
            raise ValueError(f"Unsupported task fields: {unknown}")
        if not fields:
            return
        values = []
        columns = []
        for key, value in fields.items():
            columns.append(f"{key} = ?")
            values.append(json.dumps(value, ensure_ascii=False) if key == "plan_json" else value)
        values.append(task_id)
        with self.connect() as conn:
            conn.execute(f"UPDATE build_tasks SET {', '.join(columns)} WHERE id = ?", values)

    def get_task(self, task_id: str) -> dict | None:
        with self.connect() as conn:
            row = conn.execute("SELECT * FROM build_tasks WHERE id = ?", (task_id,)).fetchone()
        return self._task_dict(row) if row else None

    def list_tasks(self, limit: int = 50) -> list[dict]:
        with self.connect() as conn:
            rows = conn.execute(
                "SELECT * FROM build_tasks ORDER BY created_at DESC, rowid DESC LIMIT ?",
                (min(max(limit, 1), 200),),
            ).fetchall()
        return [self._task_dict(row) for row in rows]

    def latest_success_task_id(self) -> str | None:
        """Most recent successful build; failed/cancelled/running tasks are never protected by this."""
        with self.connect() as conn:
            row = conn.execute(
                "SELECT id FROM build_tasks WHERE status = 'success' ORDER BY created_at DESC, rowid DESC LIMIT 1"
            ).fetchone()
        return row["id"] if row else None

    def delete_task(self, task_id: str) -> bool:
        with self.connect() as conn:
            cursor = conn.execute("DELETE FROM build_tasks WHERE id = ?", (task_id,))
            return cursor.rowcount > 0

    def next_queued_task(self) -> dict | None:
        with self.connect() as conn:
            row = conn.execute(
                "SELECT * FROM build_tasks WHERE status = 'queued' ORDER BY created_at LIMIT 1"
            ).fetchone()
        return self._task_dict(row) if row else None

    def mark_unfinished_failed(self) -> None:
        with self.connect() as conn:
            conn.execute(
                """UPDATE build_tasks SET status = 'failed', error = '服务重启导致任务中断', finished_at = ?
                WHERE status IN ('running', 'cancel_requested')""",
                (now_iso(),),
            )

    def add_artifact(self, task_id: str, kind: str, filename: str, relative_path: str, size: int, sha256: str) -> None:
        with self.connect() as conn:
            conn.execute(
                """INSERT INTO artifacts(task_id, kind, filename, relative_path, size, sha256, created_at)
                VALUES (?, ?, ?, ?, ?, ?, ?)""",
                (task_id, kind, filename, relative_path, size, sha256, now_iso()),
            )

    def list_artifacts(self, task_id: str) -> list[dict]:
        with self.connect() as conn:
            rows = conn.execute(
                "SELECT * FROM artifacts WHERE task_id = ? ORDER BY kind, id", (task_id,)
            ).fetchall()
        return [dict(row) for row in rows]

    def get_artifact(self, artifact_id: int) -> dict | None:
        with self.connect() as conn:
            row = conn.execute("SELECT * FROM artifacts WHERE id = ?", (artifact_id,)).fetchone()
        return dict(row) if row else None

    def audit(self, actor: str, action: str, detail: dict) -> None:
        with self.connect() as conn:
            conn.execute(
                "INSERT INTO audit_log(actor, action, detail, created_at) VALUES (?, ?, ?, ?)",
                (actor, action, json.dumps(detail, ensure_ascii=False), now_iso()),
            )

    def new_id(self) -> str:
        return uuid.uuid4().hex
