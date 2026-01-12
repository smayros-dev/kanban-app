import React from 'react';
import PropTypes from 'prop-types';
import TaskCard from './TaskCard';

/**
 * Column component - represents a single column in the kanban board
 */
const Column = ({ 
  status, 
  title, 
  tasks, 
  onDragOver, 
  onDrop, 
  onDeleteTask, 
  onDragStart 
}) => {
  const filteredTasks = tasks.filter(task => task.status === status);

  return (
    <div 
      className={`column column-${status}`}
      onDragOver={onDragOver}
      onDrop={(e) => onDrop(e, status)}
    >
      <h2>{title}</h2>
      
      <div className="task-list">
        {filteredTasks.map(task => (
          <TaskCard 
            key={task.id}
            task={task}
            onDelete={onDeleteTask}
            onDragStart={onDragStart}
          />
        ))}
      </div>
    </div>
  );
};

Column.propTypes = {
  status: PropTypes.string.isRequired,
  title: PropTypes.string.isRequired,
  tasks: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      content: PropTypes.string.isRequired,
      status: PropTypes.string.isRequired,
    })
  ).isRequired,
  onDragOver: PropTypes.func.isRequired,
  onDrop: PropTypes.func.isRequired,
  onDeleteTask: PropTypes.func.isRequired,
  onDragStart: PropTypes.func.isRequired,
};

export default Column;
