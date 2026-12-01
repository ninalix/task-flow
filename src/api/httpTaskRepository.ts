import type { Task } from "../types";
import type { TaskRepository, CreateTaskInput, UpdateTaskInput } from "./taskRepository";
import { API_BASE_URL } from "../config/api";

export const httpTaskRepository: TaskRepository = {
  async getTasks(signal?) {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      signal
    });

    if (!response.ok) {
      throw new Error("Failed to fetch tasks.");
    }

    const data: Task[] = await response.json();
    return data;
  },

  async getTask(id, signal?) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      signal
    });

    if(response.status === 404) {
      return null;
    }

    if(!response.ok) {
      throw new Error("Failed to fetch task.");
    }

    const data: Task = await response.json();
    return data;
  }, 

  async createTask(task: CreateTaskInput) {
    const response = await fetch(`${API_BASE_URL}/tasks`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(task)
    });

    if(!response.ok) {
      throw new Error("Failed to create task.");
    }

    const createdTask: Task = await response.json();
    return createdTask;
  },

  async updateTask(id: string, task: UpdateTaskInput) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(task)
    });

    if(!response.ok) {
      throw new Error("Failed to update task.");
    }

    const updatedTask: Task = await response.json();
    return updatedTask;
  },

  async deleteTask(id: string) {
    const response = await fetch(`${API_BASE_URL}/tasks/${id}`, {
      method: "DELETE"
    });

    if(!response.ok) {
      throw new Error("Failed to delete task.");
    }
  },
};