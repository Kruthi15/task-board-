import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import { generateId, getTasksForColumn } from '../../utils/helpers';
import SearchFilter from '../../components/SearchFilter';
import { Task, Column } from '../../types';
import './BoardDetail.css';

const BoardDetail: React.FC = () => {
  const { boardId } = useParams<{ boardId: string }>();
  const { state, dispatch } = useAppContext();
  
  // State declarations
  const [newColumnTitle, setNewColumnTitle] = useState('');
  const [isAddingColumn, setIsAddingColumn] = useState(false);
  const [newTask, setNewTask] = useState({
    title: '', description: '', priority: 'medium' as 'high' | 'medium' | 'low', dueDate: ''
  });
  const [showTaskModal, setShowTaskModal] = useState(false);
  const [selectedColumnId, setSelectedColumnId] = useState<string>('');
  const [draggedTask, setDraggedTask] = useState<Task | null>(null);
  const [filteredTasks, setFilteredTasks] = useState<Task[]>(state.tasks);
  
  // Task editing states
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [showEditModal, setShowEditModal] = useState(false);
  
  // Column editing states
  const [editingColumn, setEditingColumn] = useState<Column | null>(null);
  const [showEditColumnModal, setShowEditColumnModal] = useState(false);
  const [editColumnTitle, setEditColumnTitle] = useState('');

  const board = state.boards.find(b => b.id === boardId);
  const boardColumns = state.columns.filter(col => col.boardId === boardId);

  // Column management functions
  const handleAddColumn = () => {
    if (!newColumnTitle.trim()) return;

    const newColumn: Column = {
      id: generateId(),
      boardId: boardId!,
      title: newColumnTitle,
      position: boardColumns.length
    };

    dispatch({ type: 'ADD_COLUMN', payload: newColumn });
    setNewColumnTitle('');
    setIsAddingColumn(false);
  };

  const handleEditColumn = (column: Column) => {
    setEditingColumn(column);
    setEditColumnTitle(column.title);
    setShowEditColumnModal(true);
  };

  const handleUpdateColumn = () => {
    if (!editingColumn || !editColumnTitle.trim()) return;

    const updatedColumn: Column = {
      ...editingColumn,
      title: editColumnTitle
    };

    dispatch({ type: 'UPDATE_COLUMN', payload: updatedColumn });
    setEditingColumn(null);
    setEditColumnTitle('');
    setShowEditColumnModal(false);
  };

  const handleDeleteColumn = (columnId: string) => {
    const columnTasks = state.tasks.filter(task => task.columnId === columnId);
    
    if (columnTasks.length > 0) {
      if (!window.confirm(`This column has ${columnTasks.length} task(s). Deleting it will also delete all tasks. Are you sure?`)) {
        return;
      }
    } else {
      if (!window.confirm('Are you sure you want to delete this column?')) {
        return;
      }
    }

    dispatch({ type: 'DELETE_COLUMN', payload: columnId });
  };

  // Task management functions
  const handleAddTask = (columnId: string) => {
    setSelectedColumnId(columnId);
    setShowTaskModal(true);
  };

  const handleCreateTask = () => {
    if (!newTask.title.trim()) return;

    const task: Task = {
      id: generateId(),
      columnId: selectedColumnId,
      title: newTask.title,
      description: newTask.description,
      createdBy: state.userProfile.name,
      priority: newTask.priority,
      dueDate: newTask.dueDate,
      position: state.tasks.filter(t => t.columnId === selectedColumnId).length,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    dispatch({ type: 'ADD_TASK', payload: task });
    setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });
    setShowTaskModal(false);
    setFilteredTasks([...state.tasks, task]);
  };

  const handleEditTask = (task: Task) => {
    setEditingTask(task);
    setNewTask({
      title: task.title,
      description: task.description,
      priority: task.priority,
      dueDate: task.dueDate
    });
    setShowEditModal(true);
  };

  const handleUpdateTask = () => {
    if (!editingTask || !newTask.title.trim()) return;

    const updatedTask: Task = {
      ...editingTask,
      title: newTask.title,
      description: newTask.description,
      priority: newTask.priority,
      dueDate: newTask.dueDate,
      updatedAt: new Date()
    };

    dispatch({ type: 'UPDATE_TASK', payload: updatedTask });
    setEditingTask(null);
    setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });
    setShowEditModal(false);
    setFilteredTasks(filteredTasks.map(t => t.id === updatedTask.id ? updatedTask : t));
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      dispatch({ type: 'DELETE_TASK', payload: taskId });
      setFilteredTasks(filteredTasks.filter(t => t.id !== taskId));
    }
  };

  // Drag and drop handlers
  const handleDragStart = (task: Task) => {
    setDraggedTask(task);
  };

  const handleDragOver = (e: React.DragEvent, columnId: string) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent, targetColumnId: string) => {
    e.preventDefault();
    if (!draggedTask) return;

    if (draggedTask.columnId !== targetColumnId) {
      const updatedTask: Task = {
        ...draggedTask,
        columnId: targetColumnId,
        position: state.tasks.filter(t => t.columnId === targetColumnId).length,
        updatedAt: new Date()
      };
      dispatch({ type: 'UPDATE_TASK', payload: updatedTask });
    }
    setDraggedTask(null);
  };

  if (!board) {
    return (
      <div className="container">
        <div className="error-state">
          <h2>Board not found</h2>
          <p>The board you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="board-detail">
      <div className="board-header">
        <h1>{board.title}</h1>
        <p>{board.description}</p>
      </div>

      <SearchFilter 
        tasks={state.tasks} 
        onFilterChange={setFilteredTasks} 
      />
      
      <div className="columns-container">
        {boardColumns.map(column => (
          <div 
            key={column.id} 
            className="column"
            onDragOver={(e) => handleDragOver(e, column.id)}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="column-header">
              <div className="column-title">
                <h3>{column.title}</h3>
                <div className="column-actions">
                  <button 
                    className="btn-icon"
                    onClick={() => handleEditColumn(column)}
                    title="Edit column"
                  >
                    ✏️
                  </button>
                  <button 
                    className="btn-icon"
                    onClick={() => handleDeleteColumn(column.id)}
                    title="Delete column"
                  >
                    🗑️
                  </button>
                </div>
              </div>
              <button 
                className="btn btn-primary" 
                onClick={() => handleAddTask(column.id)}
              >
                Add Task
              </button>
            </div>

            <div className="tasks-list">
              {getTasksForColumn(filteredTasks, column.id).map(task => (
                <div 
                  key={task.id} 
                  className="task-card"
                  draggable
                  onDragStart={() => handleDragStart(task)}
                >
                  <div className="task-header">
                    <h4>{task.title}</h4>
                    <div className="task-actions">
                      <span className={`priority-badge priority-${task.priority}`}>
                        {task.priority}
                      </span>
                      <button 
                        className="btn-icon"
                        onClick={() => handleEditTask(task)}
                        title="Edit task"
                      >
                        ✏️
                      </button>
                      <button 
                        className="btn-icon"
                        onClick={() => handleDeleteTask(task.id)}
                        title="Delete task"
                      >
                        🗑️
                  </button>
                    </div>
                  </div>
                  <p>{task.description}</p>
                  <div className="task-footer">
                    <small>By: {task.createdBy}</small>
                    {task.dueDate && <small>Due: {new Date(task.dueDate).toLocaleDateString()}</small>}
                  </div>
                </div>
              ))}
              {getTasksForColumn(filteredTasks, column.id).length === 0 && (
                <p className="no-tasks">No tasks</p>
              )}
            </div>
          </div>
        ))}
        
        <div className="add-column">
          {isAddingColumn ? (
            <div className="add-column-form">
              <input
                type="text"
                value={newColumnTitle}
                onChange={(e) => setNewColumnTitle(e.target.value)}
                placeholder="Enter column title"
                autoFocus
                onKeyPress={(e) => e.key === 'Enter' && handleAddColumn()}
              />
              <div className="add-column-actions">
                <button className="btn btn-primary" onClick={handleAddColumn}>
                  Add
                </button>
                <button 
                  className="btn btn-secondary" 
                  onClick={() => setIsAddingColumn(false)}
                >
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button 
              className="btn btn-primary"
              onClick={() => setIsAddingColumn(true)}
            >
              Add Column
            </button>
          )}
        </div>
      </div>

      {/* Task Creation Modal */}
      {showTaskModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Task</h2>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter task description"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              />
            </div>
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={handleCreateTask}
                disabled={!newTask.title.trim()}
              >
                Create Task
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowTaskModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Task Modal */}
      {showEditModal && editingTask && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Task</h2>
            <div className="form-group">
              <label>Title *</label>
              <input
                type="text"
                value={newTask.title}
                onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                placeholder="Enter task title"
              />
            </div>
            <div className="form-group">
              <label>Description</label>
              <textarea
                value={newTask.description}
                onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                placeholder="Enter task description"
                rows={3}
              />
            </div>
            <div className="form-group">
              <label>Priority</label>
              <select
                value={newTask.priority}
                onChange={(e) => setNewTask({ ...newTask, priority: e.target.value as any })}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div className="form-group">
              <label>Due Date</label>
              <input
                type="date"
                value={newTask.dueDate}
                onChange={(e) => setNewTask({ ...newTask, dueDate: e.target.value })}
              />
            </div>
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={handleUpdateTask}
                disabled={!newTask.title.trim()}
              >
                Update Task
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setShowEditModal(false);
                  setEditingTask(null);
                  setNewTask({ title: '', description: '', priority: 'medium', dueDate: '' });
                }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger"
                onClick={() => {
                  handleDeleteTask(editingTask.id);
                  setShowEditModal(false);
                  setEditingTask(null);
                }}
              >
                Delete Task
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Edit Column Modal */}
      {showEditColumnModal && editingColumn && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Edit Column</h2>
            <div className="form-group">
              <label>Column Title *</label>
              <input
                type="text"
                value={editColumnTitle}
                onChange={(e) => setEditColumnTitle(e.target.value)}
                placeholder="Enter column title"
              />
            </div>
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={handleUpdateColumn}
                disabled={!editColumnTitle.trim()}
              >
                Update Column
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => {
                  setShowEditColumnModal(false);
                  setEditingColumn(null);
                  setEditColumnTitle('');
                }}
              >
                Cancel
              </button>
              <button 
                className="btn btn-danger"
                onClick={() => {
                  handleDeleteColumn(editingColumn.id);
                  setShowEditColumnModal(false);
                  setEditingColumn(null);
                }}
              >
                Delete Column
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoardDetail;