import React from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTasks } from './hooks/useTasks';
import Column from './components/Column';
import { 
  DEFAULT_TASKS, 
  COLUMNS, 
  COLUMN_TITLES, 
  STORAGE_KEY 
} from './constants/kanbanConstants';
import './kanban.css';

/**
 * KanbanBoard - Main component for the kanban board application
 */
const KanbanBoard = () => {
  // Manage tasks with localStorage persistence
  const [storedTasks, setStoredTasks] = useLocalStorage(STORAGE_KEY, DEFAULT_TASKS);
  
  // Task management hooks and state
  const {
    tasks,
    newTask,
    setNewTask,
    addTask,
    deleteTask,
    moveTask,
  } = useTasks(storedTasks);

  // Sync tasks to localStorage whenever they change
  React.useEffect(() => {
    setStoredTasks(tasks);
  }, [tasks, setStoredTasks]);

  // Drag and drop handlers
  const handleDragStart = (e, id) => {
    e.dataTransfer.setData("id", id);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e, status) => {
    const id = e.dataTransfer.getData("id");
    moveTask(id, status);
  };

  // Form submission handler
  const handleAddTask = (e) => {
    e.preventDefault();
    addTask(newTask);
    setNewTask("");
  };

  return (
    <div className="kanban-container">
      <header className="header">
        <h1>Kanban React (Persistant)</h1>
        <form onSubmit={handleAddTask} className="add-task-form">
          <input 
            type="text" 
            placeholder="Nouvelle tâche..." 
            value={newTask}
            onChange={(e) => setNewTask(e.target.value)}
            aria-label="New task input"
          />
          <button type="submit">Ajouter</button>
        </form>
      </header>

      <div className="board">
        {COLUMNS.map(status => (
          <Column
            key={status}
            status={status}
            title={COLUMN_TITLES[status]}
            tasks={tasks}
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onDeleteTask={deleteTask}
            onDragStart={handleDragStart}
          />
        ))}
      </div>
    </div>
  );
};

export default KanbanBoard;
