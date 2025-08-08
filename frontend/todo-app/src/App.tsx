import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Tasks from './pages/Tasks';
import Projects from './pages/Projects';
import Sidebar from './components/Sidebar';
import './styles/globals.css';

const App: React.FC = () => {
  return (
    <Router>
      <div className="app-container">
        <Sidebar />
        <main className="main-content">
          <Switch>
            <Route path="/" exact component={Dashboard} />
            <Route path="/tasks" component={Tasks} />
            <Route path="/projects" component={Projects} />
          </Switch>
        </main>
      </div>
    </Router>
  );
};

export default App;