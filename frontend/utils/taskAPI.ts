// utils/taskAPI.ts
import { fetchClient } from './fetchClient';
import { API_BASE_URL } from '../constants/api';

const TASKS_API_URL = `${API_BASE_URL}/tasks`;

export interface Task {
  id: string;
  title: string;
  description?: string;
  completed: boolean;
  priority: 'low' | 'medium' | 'high';
  due_date?: string;
  user_id: string;
  created_at: string;
  updated_at: string;
}

export interface CreateTaskData {
  title: string;
  description?: string;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
}

export interface UpdateTaskData {
  title?: string;
  description?: string;
  completed?: boolean;
  priority?: 'low' | 'medium' | 'high';
  due_date?: string;
}

export const taskAPI = {
  // Get all tasks for the authenticated user
  getTasks: async (): Promise<Task[]> => {
    const response = await fetchClient(TASKS_API_URL);
    if (!response.ok) {
      throw new Error('Failed to fetch tasks');
    }
    return response.json();
  },

  // Get a specific task by ID
  getTaskById: async (id: string): Promise<Task> => {
    const response = await fetchClient(`${TASKS_API_URL}/${id}`);
    if (!response.ok) {
      throw new Error('Failed to fetch task');
    }
    return response.json();
  },

  // Create a new task
  createTask: async (taskData: CreateTaskData): Promise<Task> => {
    const response = await fetchClient(TASKS_API_URL, {
      method: 'POST',
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Failed to create task');
    }
    return response.json();
  },

  // Update a task
  updateTask: async (id: string, taskData: UpdateTaskData): Promise<Task> => {
    const response = await fetchClient(`${TASKS_API_URL}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(taskData),
    });
    if (!response.ok) {
      throw new Error('Failed to update task');
    }
    return response.json();
  },

  // Delete a task
  deleteTask: async (id: string): Promise<void> => {
    const response = await fetchClient(`${TASKS_API_URL}/${id}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      throw new Error('Failed to delete task');
    }
  },

  // Toggle task completion status
  toggleTaskCompletion: async (id: string): Promise<Task> => {
    const response = await fetchClient(`${TASKS_API_URL}/${id}/complete`, {
      method: 'PATCH',
    });
    if (!response.ok) {
      throw new Error('Failed to toggle task completion');
    }
    return response.json();
  },
};