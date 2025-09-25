import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../../context/AppContext';
import './BoardList.css';

const BoardList: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const navigate = useNavigate();
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBoard, setNewBoard] = useState({
    title: '',
    description: ''
  });

  const handleCreateBoard = () => {
    if (!newBoard.title.trim()) return;

    const board = {
      id: Date.now().toString(),
      title: newBoard.title,
      description: newBoard.description,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    dispatch({ type: 'ADD_BOARD', payload: board });
    setNewBoard({ title: '', description: '' });
    setShowCreateModal(false);
    
    // Navigate to the new board
    navigate(`/board/${board.id}`);
  };

  const handleOpenBoard = (boardId: string) => {
    navigate(`/board/${boardId}`);
  };

  return (
    <div className="container">
      <div className="board-list-header">
        <h1>Task Boards</h1>
        <button 
          className="btn btn-primary"
          onClick={() => setShowCreateModal(true)}
        >
          Create New Board
        </button>
      </div>
      
      <div className="board-table-container">
        {state.boards.length > 0 ? (
          <table className="board-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Description</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {state.boards.map((board) => (
                <tr key={board.id}>
                  <td>{board.title}</td>
                  <td>{board.description}</td>
                  <td>{new Date(board.createdAt).toLocaleDateString()}</td>
                  <td>
                    <button 
                      className="btn btn-primary"
                      onClick={() => handleOpenBoard(board.id)}
                    >
                      Open
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <div className="empty-state">
            <p>No boards created yet. Create your first board to get started!</p>
          </div>
        )}
      </div>

      {/* Create Board Modal */}
      {showCreateModal && (
        <div className="modal-overlay">
          <div className="modal">
            <h2>Create New Board</h2>
            <div className="form-group">
              <label htmlFor="board-title">Board Title *</label>
              <input
                type="text"
                id="board-title"
                value={newBoard.title}
                onChange={(e) => setNewBoard({ ...newBoard, title: e.target.value })}
                placeholder="Enter board title"
              />
            </div>
            <div className="form-group">
              <label htmlFor="board-description">Description</label>
              <textarea
                id="board-description"
                value={newBoard.description}
                onChange={(e) => setNewBoard({ ...newBoard, description: e.target.value })}
                placeholder="Enter board description"
                rows={3}
              />
            </div>
            <div className="modal-actions">
              <button 
                className="btn btn-primary"
                onClick={handleCreateBoard}
                disabled={!newBoard.title.trim()}
              >
                Create Board
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowCreateModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BoardList;