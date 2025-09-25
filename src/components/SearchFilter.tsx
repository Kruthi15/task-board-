import React, { useState } from 'react';
import { Task } from '../types';
import './SearchFilter.css';

interface SearchFilterProps {
  tasks: Task[];
  onFilterChange: (filteredTasks: Task[]) => void;
}

const SearchFilter: React.FC<SearchFilterProps> = ({ tasks, onFilterChange }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'all' | 'high' | 'medium' | 'low'>('all');
  const [dueDateFilter, setDueDateFilter] = useState<'all' | 'today' | 'week' | 'overdue'>('all');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const term = e.target.value;
    setSearchTerm(term);
    applyFilters(term, priorityFilter, dueDateFilter);
  };

  const applyFilters = (search: string, priority: string, dueDate: string) => {
    let filtered = tasks;

    // Search filter
    if (search) {
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(search.toLowerCase()) ||
        task.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Priority filter
    if (priority !== 'all') {
      filtered = filtered.filter(task => task.priority === priority);
    }

    // Due date filter
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const nextWeek = new Date(today);
    nextWeek.setDate(nextWeek.getDate() + 7);

    switch (dueDate) {
      case 'today':
        filtered = filtered.filter(task => {
          const taskDate = new Date(task.dueDate);
          return taskDate.toDateString() === today.toDateString();
        });
        break;
      case 'week':
        filtered = filtered.filter(task => {
          const taskDate = new Date(task.dueDate);
          return taskDate >= today && taskDate <= nextWeek;
        });
        break;
      case 'overdue':
        filtered = filtered.filter(task => {
          const taskDate = new Date(task.dueDate);
          return taskDate < today;
        });
        break;
    }

    onFilterChange(filtered);
  };

  return (
    <div className="search-filter">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={handleSearchChange}
          className="search-input"
        />
      </div>
      
      <div className="filter-group">
        <select 
          value={priorityFilter}
          onChange={(e) => {
            setPriorityFilter(e.target.value as any);
            applyFilters(searchTerm, e.target.value, dueDateFilter);
          }}
          className="filter-select"
        >
          <option value="all">All Priorities</option>
          <option value="high">High Priority</option>
          <option value="medium">Medium Priority</option>
          <option value="low">Low Priority</option>
        </select>

        <select 
          value={dueDateFilter}
          onChange={(e) => {
            setDueDateFilter(e.target.value as any);
            applyFilters(searchTerm, priorityFilter, e.target.value);
          }}
          className="filter-select"
        >
          <option value="all">All Dates</option>
          <option value="today">Due Today</option>
          <option value="week">Due This Week</option>
          <option value="overdue">Overdue</option>
        </select>
      </div>
    </div>
  );
};

export default SearchFilter;