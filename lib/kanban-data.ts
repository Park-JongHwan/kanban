import { Column, Task } from "@/types/kanban";

export const INITIAL_COLUMNS: Column[] = [
  { id: "todo", title: "To Do" },
  { id: "in-progress", title: "In Progress" },
  { id: "done", title: "Done" },
];

export const INITIAL_TASKS: Task[] = [];
