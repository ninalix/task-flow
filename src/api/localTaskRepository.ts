import type { Task } from "../types";
import type { TaskRepository, CreateTaskInput, UpdateTaskInput } from "./taskRepository";
import { seedTasks } from "../data/seedData";

const STORAGE_KEY = "taskflow-tasks-v1";

function loadTasks(): Task[] {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (stored === null) {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(seedTasks)
    );

    return seedTasks;
  }

  const tasks: Task[] = JSON.parse(stored);
  return tasks;
}

function saveTasks(tasks: Task[]): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

export const localTaskRepository: TaskRepository = {
  async getTasks(): Promise<Task[]> {
    return loadTasks();
  },

  async getTask(id: string): Promise<Task | null> {
    const tasks = loadTasks();

    const matchingTask = tasks.find(task => task.id === id);

    return matchingTask ?? null;
  },

  async createTask(task: CreateTaskInput): Promise<Task> {
    const tasks = loadTasks();

    const newId = crypto.randomUUID();

    const newTask = {
      ...task,
      id: newId
    };

    const updatedTasks = [...tasks, newTask];

    saveTasks(updatedTasks);

    return newTask;
  },
  
  async updateTask(id: string, task: UpdateTaskInput): Promise<Task> {
    const tasks = loadTasks();

    const existingTask = tasks.find(task => task.id === id);

    if(!existingTask) {
      throw new Error("Task not found.");
    }

    const updatedTask = {
      ...existingTask,
      ...task
    };

    const updatedTasks = tasks.map(currentTask =>
      currentTask.id === id ? updatedTask : currentTask
    );

    saveTasks(updatedTasks);

    return updatedTask;
  },
  
  async deleteTask(id: string): Promise<void> {
    const tasks = loadTasks();

    const existingTask = tasks.find(task => task.id === id);

    if(!existingTask) {
      throw new Error("Task not found.");
    }

    const updatedTasks = tasks.filter(task => task.id !== id);

    saveTasks(updatedTasks);
  }
};