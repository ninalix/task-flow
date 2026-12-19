import type { Project } from "../types";
import type { ProjectRepository } from "./projectRepository";
import { API_BASE_URL } from "../config/api";

export const httpProjectRepository: ProjectRepository = {
  async getProjects(signal?) {
    const response = await fetch(`${API_BASE_URL}/projects`, {
      signal
    });

    if(!response.ok) {
      throw new Error("Failed to fetch projects.");
    }

    const data: Project[] = await response.json();
    return data;
  },
}