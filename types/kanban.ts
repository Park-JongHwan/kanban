export type Priority = "low" | "medium" | "high";

export interface Task {
  id: string;
  columnId: string;
  title: string;
  content: string;
  priority: Priority;
  createdAt: string;
}

export interface Column {
  id: string;
  title: string;
}
