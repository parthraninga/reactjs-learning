import React from 'react';
import { PieChart, Pie, Cell, Tooltip } from 'recharts';
import { useTasks } from '../hooks/useTasks';
import { Task } from '../types';

const ProgressChart: React.FC = () => {
    const { tasks } = useTasks();
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task: Task) => task.completed).length;
    const data = [
        { name: 'Completed', value: completedTasks },
        { name: 'Remaining', value: totalTasks - completedTasks },
    ];

    const COLORS = ['#4caf50', '#f44336'];

    return (
        <div>
            <h2>Task Completion Progress</h2>
            <PieChart width={400} height={400}>
                <Pie
                    data={data}
                    cx={200}
                    cy={200}
                    innerRadius={60}
                    outerRadius={80}
                    fill="#8884d8"
                    paddingAngle={5}
                    dataKey="value"
                >
                    {data.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                </Pie>
                <Tooltip />
            </PieChart>
        </div>
    );
};

export default ProgressChart;