import { describe, test, expect, beforeEach } from "vitest";
import { localTaskRepository } from "./localTaskRepository";
import { seedTasks } from "../data/seedData";
import type { Task } from "../types";
import type { CreateTaskInput, UpdateTaskInput } from "./taskRepository";

describe("localTaskRepository", () => {
  beforeEach(() => {
    localStorage.removeItem("taskflow-tasks-v1");
  });

  test("initialises tasks with seed data when storage is empty", async () => {
    const tasks = await localTaskRepository.getTasks();

    expect(tasks).toEqual(seedTasks);

    const stored = localStorage.getItem("taskflow-tasks-v1");

    if(stored === null) {
      throw new Error("Seed data was not saved to localStorage.");
    }

    const storedData = JSON.parse(stored);
    expect(storedData).toEqual(seedTasks);
  });

  test("returns existing tasks from localStorage", async () => {
    // Arrange
    const myTasks = [{...seedTasks[0], title: "Test1"}];
    localStorage.setItem("taskflow-tasks-v1", JSON.stringify(myTasks));

    // Act
    const tasks = await localTaskRepository.getTasks();

    // Assert
    expect(tasks).toEqual(myTasks);
  });

  test("preserves an empty task list without reinitialising seed data", async () => {
    // Arrange
    const emptyTask: Task[] = [];
    localStorage.setItem("taskflow-tasks-v1", JSON.stringify(emptyTask));

    // Act
    const tasks = await localTaskRepository.getTasks();

    // Assert
    expect(tasks).toEqual(emptyTask);
  });

  test("returns a task by its ID", async () => {
    // Arrange
    const myTask = seedTasks[0];

    // Act
    const task = await localTaskRepository.getTask(myTask.id);

    // Assert
    expect(task).toEqual(myTask);
  });

  test("returns null when task does not exist", async () => {
    // Arrange
    const nonExistentId = "non-existent-id";

    // Act
    const task = await localTaskRepository.getTask(nonExistentId);

    // Assert
    expect(task).toBeNull();
  });

  test("creates a task with a generated ID", async () => {
    // Arrange
    const newTask: CreateTaskInput = {
      title: "New test task",
      description: "Testing local repository",
      status: "todo",
      priority: "medium",
      projectId: "1",
      dueDate: null
    };

    // Act
    const task = await localTaskRepository.createTask(newTask);

    // Assert
    expect(task).toMatchObject(newTask);
    expect(task.id).toEqual(expect.any(String));
    expect(task.id).not.toBe("");
  });

  test("generates unique IDs for different tasks", async () => {
    // Arrange
    const newTask: CreateTaskInput = {
      title: "New test task",
      description: "Testing local repository",
      status: "todo",
      priority: "medium",
      projectId: "1",
      dueDate: null
    };

    // Act
    const task1 = await localTaskRepository.createTask(newTask);
    const task2 = await localTaskRepository.createTask(newTask);

    // Assert
    expect(task1.id).not.toEqual(task2.id);
  });

  test("persists the created task in localStorage", async () => {
    // Arrange
    const newTask: CreateTaskInput = {
      title: "New test task",
      description: "Testing local repository",
      status: "todo",
      priority: "medium",
      projectId: "1",
      dueDate: null
    };

    // Act
    const task = await localTaskRepository.createTask(newTask);

    // Assert
    const stored = localStorage.getItem("taskflow-tasks-v1");
    if(stored === null) {
      throw new Error("Seed data was not saved to localStorage.");
    }

    const storedData: Task[] = JSON.parse(stored);

    expect(storedData).toEqual([...seedTasks, task]);
  });

  test("updates a task while preserving unchanged properties", async () => {
    // Arrange
    const originalTask = seedTasks[0];

    const updateTask: UpdateTaskInput = {
      title: "Update test"
    };
    
    // Act
    const task = await localTaskRepository.updateTask(originalTask.id, updateTask);

    // Assert
    expect(task).toEqual({...originalTask, ...updateTask});

    const storedTask = await localTaskRepository.getTask(originalTask.id);
    expect(storedTask).toEqual({...originalTask, ...updateTask});
  });

  test("clears an existing due date when updated to null", async () => {
    // Arrange
    const newTask: CreateTaskInput = {
      title: "New test task",
      description: "Testing local repository",
      status: "todo",
      priority: "medium",
      projectId: "1",
      dueDate: "2026-12-31"
    };

    const updateTask: UpdateTaskInput = {
      dueDate: null
    };

    const task = await localTaskRepository.createTask(newTask);

    // Act
    const update = await localTaskRepository.updateTask(task.id, updateTask);
    
    // Assert
    expect(update.dueDate).toBeNull();
    
    const storedTask = await localTaskRepository.getTask(update.id);
    expect(storedTask?.dueDate).toBeNull();
  });

  test("throws an error when updating a non-existent task", async () => {
    // Arrange
    const nonExistentId = "non-existent-id";

    const updateTask: UpdateTaskInput = {
      title: "Update task title"
    };

    // Act & Assert
    await expect(
      localTaskRepository.updateTask(nonExistentId, updateTask)
    ).rejects.toThrow("Task not found.");
  });

  test("deletes the specified task while preserving other tasks", async () => {
    // Arrange
    const taskToDelete = seedTasks[0];
    const expectedTasks = seedTasks.filter(task => task.id !== taskToDelete.id);

    // Act
    await localTaskRepository.deleteTask(taskToDelete.id);

    // Assert
    const deleteTask = await localTaskRepository.getTask(taskToDelete.id);
    expect(deleteTask).toBeNull();
    
    const tasks = await localTaskRepository.getTasks();
    
    expect(tasks).toHaveLength(seedTasks.length - 1);
    expect(tasks).toEqual(expectedTasks);
  });

  test("persists the deletion in localStorage", async () => {
    // Arrange
    const taskToDelete = seedTasks[0];
    const expectedTasks = seedTasks.filter(task => task.id !== taskToDelete.id);

    // Act
    await localTaskRepository.deleteTask(taskToDelete.id);

    // Assert
    const stored = localStorage.getItem("taskflow-tasks-v1");
    if(stored === null) {
      throw new Error("Tasks were not saved to localStorage after deletion.");
    }

    const storedData: Task[] = JSON.parse(stored);

    expect(storedData).toEqual(expectedTasks);
  });

  test("throws an error when deleting a non-existent task", async () => {
    // Arrange
    const nonExistentId = "non-existent-id";

    // Act & Assert
    await expect(localTaskRepository.deleteTask(nonExistentId)).rejects.toThrow("Task not found.");
  });
});