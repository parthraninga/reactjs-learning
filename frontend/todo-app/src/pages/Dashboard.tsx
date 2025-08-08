import React from 'react';
import TaskList from '../components/TaskList';
import Calendar from '../components/Calendar';
import ProgressChart from '../components/ProgressChart';
import Sidebar from '../components/Sidebar';

const Dashboard: React.FC = () => {
    return (
        <div className="dashboard">
            <Sidebar />
            <div className="main-content">
                <h1>Dashboard</h1>
                <ProgressChart />
                <Calendar />
                <TaskList />
            </div>
        </div>
    );
};

export default Dashboard;