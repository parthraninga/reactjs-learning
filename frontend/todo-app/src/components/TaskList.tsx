import React from 'react';
import TaskCard from './TaskCard';
import { Task } from '../types';

interface TaskListProps {
  tasks: Task[];
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
  onToggle: (id: string) => void;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, onDelete, onEdit, onToggle }) => {
  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onDelete={onDelete} 
          onEdit={onEdit} 
          onToggle={onToggle}
        />
      ))}
    </div>
  );
};

export default TaskList;