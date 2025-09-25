import React, { useState } from 'react';
import { useAppContext } from '../../context/AppContext';
import './Settings.css';

const Settings: React.FC = () => {
  const { state, dispatch } = useAppContext();
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleThemeToggle = () => {
    const newTheme = state.settings.theme === 'light' ? 'dark' : 'light';
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { theme: newTheme }
    });
    
    // Apply theme to document
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  const handlePriorityColorChange = (priority: 'high' | 'medium' | 'low', color: string) => {
    const newColors = { ...state.settings.priorityColors, [priority]: color };
    dispatch({
      type: 'UPDATE_SETTINGS',
      payload: { priorityColors: newColors }
    });
  };

  const handleResetData = () => {
    localStorage.clear();
    window.location.reload();
  };

  const exportData = () => {
    const data = {
      boards: state.boards,
      columns: state.columns,
      tasks: state.tasks,
      userProfile: state.userProfile,
      settings: state.settings,
      exportDate: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `task-board-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportData = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target?.result as string);
        // Basic validation
        if (data.boards && data.columns && data.tasks) {
          if (window.confirm('This will replace all your current data. Continue?')) {
            dispatch({ type: 'LOAD_DATA', payload: data });
          }
        } else {
          alert('Invalid backup file format');
        }
      } catch (error) {
        alert('Error reading backup file');
      }
    };
    reader.readAsText(file);
    event.target.value = ''; // Reset input
  };

  return (
    <div className="container">
      <div className="settings-header">
        <h1>Settings</h1>
        <p>Customize your Task Board experience</p>
      </div>

      <div className="settings-grid">
        {/* Theme Settings */}
        <div className="settings-card">
          <h3>Appearance</h3>
          <div className="setting-item">
            <div className="setting-info">
              <label htmlFor="theme-toggle">Dark Mode</label>
              <p>Switch between light and dark themes</p>
            </div>
            <div className="setting-control">
              <label className="toggle-switch">
                <input
                  type="checkbox"
                  id="theme-toggle"
                  checked={state.settings.theme === 'dark'}
                  onChange={handleThemeToggle}
                />
                <span className="toggle-slider"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Priority Colors */}
        <div className="settings-card">
          <h3>Priority Colors</h3>
          <div className="setting-item">
            <div className="setting-info">
              <label>High Priority</label>
              <p>Color for high priority tasks</p>
            </div>
            <div className="setting-control">
              <input
                type="color"
                value={state.settings.priorityColors.high}
                onChange={(e) => handlePriorityColorChange('high', e.target.value)}
              />
            </div>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <label>Medium Priority</label>
              <p>Color for medium priority tasks</p>
            </div>
            <div className="setting-control">
              <input
                type="color"
                value={state.settings.priorityColors.medium}
                onChange={(e) => handlePriorityColorChange('medium', e.target.value)}
              />
            </div>
          </div>
          
          <div className="setting-item">
            <div className="setting-info">
              <label>Low Priority</label>
              <p>Color for low priority tasks</p>
            </div>
            <div className="setting-control">
              <input
                type="color"
                value={state.settings.priorityColors.low}
                onChange={(e) => handlePriorityColorChange('low', e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Data Management */}
        <div className="settings-card">
          <h3>Data Management</h3>
          
          <div className="setting-item">
            <div className="setting-info">
              <label>Export Data</label>
              <p>Download a backup of all your data</p>
            </div>
            <div className="setting-control">
              <button className="btn btn-primary" onClick={exportData}>
                Export Backup
              </button>
            </div>
          </div>

          <div className="setting-item">
            <div className="setting-info">
              <label>Import Data</label>
              <p>Restore from a backup file</p>
            </div>
            <div className="setting-control">
              <input
                type="file"
                id="import-file"
                accept=".json"
                onChange={handleImportData}
                style={{ display: 'none' }}
              />
              <label htmlFor="import-file" className="btn btn-secondary">
                Import Backup
              </label>
            </div>
          </div>

          <div className="setting-item danger-zone">
            <div className="setting-info">
              <label>Reset All Data</label>
              <p>Permanently delete all boards, tasks, and settings</p>
            </div>
            <div className="setting-control">
              <button 
                className="btn btn-danger"
                onClick={() => setShowResetConfirm(true)}
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Reset All Data?</h3>
            <p>This action cannot be undone. All your boards, tasks, and settings will be permanently deleted.</p>
            <div className="modal-actions">
              <button 
                className="btn btn-danger"
                onClick={handleResetData}
              >
                Yes, Reset Everything
              </button>
              <button 
                className="btn btn-secondary"
                onClick={() => setShowResetConfirm(false)}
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

export default Settings;