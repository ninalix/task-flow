import type { ProjectRepository } from "./projectRepository";
import { seedProjects } from "../data/seedData";

export const localProjectRepository: ProjectRepository = {
  async getProjects() {
    return seedProjects;
  },
};