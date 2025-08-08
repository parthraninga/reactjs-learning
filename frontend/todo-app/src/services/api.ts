import axios from 'axios';
import { Task, ApiResponse } from '../types';

// Use proxy in development, direct URL in production
const API_BASE_URL = process.env.NODE_ENV === 'development' 
    ? '/Prod'  // This will be proxied to the AWS API
    : 'https://gwpbvgaf2k.execute-api.ap-south-1.amazonaws.com/Prod';

// Configure axios for CORS
const apiClient = axios.create({
    baseURL: API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

// Mock data for development/fallback
const mockTasks: Task[] = [
    {
        id: '1',
        title: 'Complete project proposal',
        description: 'Finish the project proposal for the new client',
        completed: false,
        priority: 'high',
        category: 'Work',
        dueDate: '2024-08-10',
        createdAt: '2024-08-06T00:00:00Z',
        updatedAt: '2024-08-06T00:00:00Z'
    },
    {
        id: '2',
        title: 'Review team feedback',
        description: 'Go through all the feedback from the team meeting',
        completed: true,
        priority: 'medium',
        category: 'Work',
        dueDate: '2024-08-08',
        createdAt: '2024-08-05T00:00:00Z',
        updatedAt: '2024-08-06T00:00:00Z'
    },
    {
        id: '3',
        title: 'Grocery shopping',
        description: 'Buy groceries for the week',
        completed: false,
        priority: 'low',
        category: 'Personal',
        dueDate: '2024-08-07',
        createdAt: '2024-08-06T00:00:00Z',
        updatedAt: '2024-08-06T00:00:00Z'
    }
];

export const fetchTasks = async (): Promise<Task[]> => {
    try {
        const response = await apiClient.get('/todos');
        return response.data;
    } catch (error) {
        console.warn('Failed to fetch from API, using mock data:', error);
        // Return mock data for development
        return mockTasks;
    }
};

export const createTask = async (task: Partial<Task>): Promise<Task> => {
    try {
        const response = await apiClient.post('/todos', task);
        return response.data;
    } catch (error) {
        console.warn('Failed to create task via API, using mock response:', error);
        // Return mock created task
        const newTask: Task = {
            id: Math.random().toString(36).substr(2, 9),
            title: task.title || '',
            description: task.description || '',
            completed: false,
            priority: task.priority || 'medium',
            category: task.category || 'General',
            dueDate: task.dueDate,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        return newTask;
    }
};

export const updateTask = async (taskId: string, updatedTask: Partial<Task>): Promise<Task> => {
    try {
        const response = await apiClient.put(`/todos/${taskId}`, updatedTask);
        return response.data;
    } catch (error) {
        console.warn('Failed to update task via API, using mock response:', error);
        // Return mock updated task
        return {
            ...updatedTask,
            id: taskId,
            updatedAt: new Date().toISOString()
        } as Task;
    }
};

export const deleteTask = async (taskId: string): Promise<void> => {
    try {
        await apiClient.delete(`/todos/${taskId}`);
    } catch (error) {
        console.warn('Failed to delete task via API:', error);
        // In development, we'll just log the error and continue
    }
};