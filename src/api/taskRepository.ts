import type { Task } from "../types";

export type CreateTaskInput = Omit<Task, "id">;
export type UpdateTaskInput = Partial<CreateTaskInput>;

export interface TaskRepository {
  getTasks(signal?: AbortSignal): Promise<Task[]>;
  getTask(id: string, signal?: AbortSignal): Promise<Task | null>;
  createTask(task: CreateTaskInput): Promise<Task>;
  updateTask(id: string, task: UpdateTaskInput): Promise<Task>;
  deleteTask(id: string): Promise<void>;
}