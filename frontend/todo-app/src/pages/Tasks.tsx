import React, { useEffect } from 'react';
import TaskList from '../components/TaskList';
import TaskForm from '../components/TaskForm';
import { useTasks } from '../hooks/useTasks';
import { Task } from '../types';

const Tasks: React.FC = () => {
    const { tasks, addTask, editTask, removeTask } = useTasks();

    const handleAddTask = (taskData: Partial<Task>) => {
        addTask(taskData as Task);
    };

    const handleToggleTask = (id: string) => {
        const task = tasks.find(t => t.id === id);
        if (task) {
            editTask({ ...task, completed: !task.completed });
        }
    };

    const handleEditTask = (task: Task) => {
        editTask(task);
    };

    const handleDeleteTask = (id: string) => {
        removeTask(id);
    };

    return (
        <div className="tasks-container">
            <h1>Task Management</h1>
            <TaskForm onSubmit={handleAddTask} />
            <TaskList 
                tasks={tasks} 
                onToggle={handleToggleTask}
                onEdit={handleEditTask}
                onDelete={handleDeleteTask}
            />
        </div>
    );
};

export default Tasks;