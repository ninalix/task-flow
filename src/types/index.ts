export type Project = {
  id: string;
  name: string;
  description: string;
  deadline?: string;
  status: "active" | "completed";
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: "backlog" | "todo" | "in-progress" | "done";
  priority: "critical" | "high" | "medium" | "low";
  dueDate?: string | null;
  projectId: string;
};

export type TaskSortOrder = "default" | "due-asc" | "due-desc";

export type CreateTaskInput = Omit<Task, "id">;