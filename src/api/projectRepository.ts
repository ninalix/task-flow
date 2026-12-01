import type { Project } from "../types";

export interface ProjectRepository {
  getProjects(signal?: AbortSignal): Promise<Project[]>;
}