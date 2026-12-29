from pydantic import BaseModel, Field, ConfigDict


class StrictModel(BaseModel):
    model_config = ConfigDict(extra="forbid")


class ComponentRequest(StrictModel):
    enabled: bool = True
    branch: str = "main-dev"
    expected_sha: str | None = None
    modules: list[str] | None = None


class BuildRequest(StrictModel):
    environment: str = "test"
    note: str = Field(default="", max_length=500)
    workspace_dir: str = Field(default="", max_length=500)
    backend: ComponentRequest = Field(default_factory=ComponentRequest)
    frontend: ComponentRequest = Field(default_factory=ComponentRequest)


class OpenArtifactRequest(StrictModel):
    target: str = "folder"
