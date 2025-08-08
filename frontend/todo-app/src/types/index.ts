export interface Task {
    id: string;
    title: string;
    description: string;
    completed: boolean;
    dueDate?: string;
    priority: 'low' | 'medium' | 'high';
    category: string;
    createdAt: string;
    updatedAt: string;
}

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}