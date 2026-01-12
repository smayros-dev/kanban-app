import { useReducer, useState } from 'react';

/**
 * Action types for the task reducer
 */
export const TASK_ACTIONS = {
    ADD_TASK: 'ADD_TASK',
    DELETE_TASK: 'DELETE_TASK',
    MOVE_TASK: 'MOVE_TASK',
};

/**
 * Reducer function for managing task state
 */
export const taskReducer = (state, action) => {
    console.log('🔄 Reducer called:', action.type, action.payload);

    switch (action.type) {
        case TASK_ACTIONS.ADD_TASK:
            console.log('➕ Adding new task:', action.payload);
            return [
                ...state,
                {
                    id: Date.now(),
                    content: action.payload,
                    status: 'todo'
                }
            ];

        case TASK_ACTIONS.DELETE_TASK:
            console.log('🗑️ Deleting task with ID:', action.payload);
            return state.filter(task => task.id !== action.payload);

        case TASK_ACTIONS.MOVE_TASK:
            console.log('🔀 Moving task:', action.payload.id, '→', action.payload.newStatus);
            return state.map(task => {
                if (task.id === parseInt(action.payload.id)) {
                    return { ...task, status: action.payload.newStatus };
                }
                return task;
            });

        default:
            return state;
    }
};

/**
 * Custom hook for managing tasks with localStorage persistence
 */
export const useTasks = (initialTasks) => {
    // Task list management using useReducer
    const [tasks, dispatch] = useReducer(taskReducer, initialTasks);

    // Input field state for adding new tasks
    const [newTask, setNewTask] = useState("");

    // helper function that wrap dispatch call
    const addTask = (content) => {
        console.log('📝 addTask called with content:', content);
        if (!content.trim()) {
            console.warn('⚠️ Empty content, task not added');
            return;
        } dispatch({ type: TASK_ACTIONS.ADD_TASK, payload: content });
    };

    const deleteTask = (id) => {
        console.log('🗑️ deleteTask called with ID:', id);
        dispatch({ type: TASK_ACTIONS.DELETE_TASK, payload: id });
    };

    const moveTask = (id, newStatus) => {
        console.log('🔀 moveTask called - ID:', id, 'New Status:', newStatus);
        dispatch({ type: TASK_ACTIONS.MOVE_TASK, payload: { id, newStatus } });
    };

    // Returns everything the component needs
    return {
        tasks,
        newTask,
        setNewTask,
        addTask,
        deleteTask,
        moveTask,
    };
};
