import { Task } from "@/types/kanban";
import axios from "axios";

const API_BASE_URL = "http://localhost:8080/api";

export const kanbanApi = {
  async getAllTasks(): Promise<Task[]> {
    const response = await axios.get<Task[]>(`${API_BASE_URL}/tasks`);
    return response.data;
  },

  async createTask(task: Omit<Task, "id" | "createdAt">): Promise<Task> {
    const response = await axios.post<Task>(`${API_BASE_URL}/tasks`, task);
    return response.data;
  },

  async updateTask(id: string, task: Partial<Task>): Promise<Task> {
    const response = await axios.put<Task>(`${API_BASE_URL}/tasks/${id}`, task);
    return response.data;
  },

  async moveTask(id: string, columnId: string): Promise<Task> {
    const response = await axios.patch<Task>(`${API_BASE_URL}/tasks/${id}/move?columnId=${columnId}`);
    return response.data;
  },

  async deleteTask(id: string): Promise<void> {
    await axios.delete(`${API_BASE_URL}/tasks/${id}`);
  },
};
