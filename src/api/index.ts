import type { TaskRepository } from "./taskRepository";
import { httpTaskRepository } from "./httpTaskRepository";
import { localTaskRepository } from "./localTaskRepository";

import type { ProjectRepository } from "./projectRepository";
import { httpProjectRepository } from "./httpProjectRepository";
import { localProjectRepository } from "./localProjectRepository";

const dataSource = import.meta.env.VITE_DATA_SOURCE ?? "http";

export const taskRepository: TaskRepository = dataSource === "local" ? localTaskRepository : httpTaskRepository;

export const projectRepository: ProjectRepository = dataSource === "local" ? localProjectRepository : httpProjectRepository;