export interface RepoModule {
  id: string
  label: string
}

export interface Repo {
  id: string
  name: string
  url: string
  default_branch: string
  modules: RepoModule[]
}

export interface RefInfo {
  full_ref: string
  sha: string
  subject: string
  author: string
  date: string
  branch?: string
  tag?: string
  type: 'branch' | 'tag'
  policy_label?: string
}

export interface Commit {
  sha: string
  short_sha: string
  parents: string[]
  author: string
  date: string
  subject: string
  decorations: string[]
}

export interface CommitDetail {
  commit: Commit
  files: Array<{ status: string; path: string }>
  diff: string
  diff_truncated: boolean
}

export interface Artifact {
  id: number
  task_id: string
  kind: string
  filename: string
  size: number
  sha256: string
}

export interface TaskComponentConfig {
  enabled: boolean
  branch: string
  expected_sha?: string | null
  modules?: string[]
}

export interface Task {
  id: string
  environment: string
  status: string
  note: string
  error: string
  is_latest_success?: boolean
  can_delete?: boolean
  delete_block_reason?: string
  created_by: string
  created_at: string
  started_at?: string | null
  finished_at?: string | null
  command_text: string
  artifact_dir?: string
  config?: {
    environment?: string
    note?: string
    workspace_dir?: string
    backend?: TaskComponentConfig
    frontend?: TaskComponentConfig
  }
  plan: {
    environment: string
    local_mode?: boolean
    workspace_dir?: string
    backend?: { branch: string; sha: string; short_sha: string; project_dir?: string; modules: Array<{ id: string; label: string }> } | null
    frontend?: { branch: string; sha: string; short_sha: string; project_dir?: string } | null
  }
  artifacts?: Artifact[]
}

export interface RuntimeInfo {
  platform: string
  os_name: string
  can_open_local: boolean
  default_workspace_dir: string
  maven_repo: string
}

export interface WorkspaceRepoStatus {
  path: string
  exists: boolean
  branch: string
  head: string
  dirty: boolean
  has_node_modules?: boolean
}

export interface WorkspaceInspect {
  workspace_dir: string
  exists: boolean
  backend: WorkspaceRepoStatus | null
  frontend: WorkspaceRepoStatus | null
}

export type BuildsView = 'records' | 'detail' | 'log'
export type LogStreamState = 'idle' | 'connecting' | 'live' | 'reconnecting' | 'ended'
