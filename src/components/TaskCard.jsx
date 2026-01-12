import React from 'react';
import PropTypes from 'prop-types';

/**
 * TaskCard component - represents a single task card in the kanban board
 */
const TaskCard = ({ task, onDelete, onDragStart }) => {
  return (
    <div 
      className="task-card"
      draggable 
      onDragStart={(e) => onDragStart(e, task.id)}
    >
      <span>{task.content}</span>
      <button 
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label="Delete task"
      >
        &times;
      </button>
    </div>
  );
};

TaskCard.propTypes = {
  task: PropTypes.shape({
    id: PropTypes.number.isRequired,
    content: PropTypes.string.isRequired,
    status: PropTypes.string.isRequired,
  }).isRequired,
  onDelete: PropTypes.func.isRequired,
  onDragStart: PropTypes.func.isRequired,
};

export default TaskCard;
