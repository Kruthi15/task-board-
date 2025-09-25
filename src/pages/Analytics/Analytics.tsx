import React from 'react';
import { useAppContext } from '../../context/AppContext';
import './Analytics.css';

const Analytics: React.FC = () => {
  const { state } = useAppContext();

  // Calculate statistics
  const totalTasks = state.tasks.length;
  const totalBoards = state.boards.length;
  
  const tasksByPriority = {
    high: state.tasks.filter(task => task.priority === 'high').length,
    medium: state.tasks.filter(task => task.priority === 'medium').length,
    low: state.tasks.filter(task => task.priority === 'low').length
  };

  const tasksByColumn: { [key: string]: number } = {};
  state.columns.forEach(column => {
    tasksByColumn[column.title] = state.tasks.filter(task => task.columnId === column.id).length;
  });

  const overdueTasks = state.tasks.filter(task => {
    if (!task.dueDate) return false;
    return new Date(task.dueDate) < new Date() && new Date(task.dueDate).toDateString() !== new Date().toDateString();
  }).length;

  return (
    <div className="container">
      <div className="analytics-header">
        <h1>Analytics Dashboard</h1>
        <p>Overview of your task board activity</p>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <h3>Total Boards</h3>
          <div className="stat-number">{totalBoards}</div>
        </div>
        
        <div className="stat-card">
          <h3>Total Tasks</h3>
          <div className="stat-number">{totalTasks}</div>
        </div>
        
        <div className="stat-card">
          <h3>Overdue Tasks</h3>
          <div className="stat-number" style={{ color: overdueTasks > 0 ? '#ef4444' : '#10b981' }}>
            {overdueTasks}
          </div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h3>Tasks by Priority</h3>
          <div className="priority-chart">
            <div className="priority-item">
              <span className="priority-label">High</span>
              <div className="priority-bar-container">
                <div 
                  className="priority-bar high" 
                  style={{ width: `${(tasksByPriority.high / totalTasks) * 100 || 0}%` }}
                ></div>
              </div>
              <span className="priority-count">{tasksByPriority.high}</span>
            </div>
            <div className="priority-item">
              <span className="priority-label">Medium</span>
              <div className="priority-bar-container">
                <div 
                  className="priority-bar medium" 
                  style={{ width: `${(tasksByPriority.medium / totalTasks) * 100 || 0}%` }}
                ></div>
              </div>
              <span className="priority-count">{tasksByPriority.medium}</span>
            </div>
            <div className="priority-item">
              <span className="priority-label">Low</span>
              <div className="priority-bar-container">
                <div 
                  className="priority-bar low" 
                  style={{ width: `${(tasksByPriority.low / totalTasks) * 100 || 0}%` }}
                ></div>
              </div>
              <span className="priority-count">{tasksByPriority.low}</span>
            </div>
          </div>
        </div>

        <div className="chart-card">
          <h3>Tasks by Column</h3>
          <div className="column-chart">
            {Object.entries(tasksByColumn).map(([columnName, count]) => (
              <div key={columnName} className="column-item">
                <span className="column-label">{columnName}</span>
                <div className="column-bar-container">
                  <div 
                    className="column-bar" 
                    style={{ width: `${(count / totalTasks) * 100 || 0}%` }}
                  ></div>
                </div>
                <span className="column-count">{count}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {totalTasks === 0 && (
        <div className="empty-analytics">
          <p>No data available. Create some tasks to see analytics!</p>
        </div>
      )}
    </div>
  );
};

export default Analytics;