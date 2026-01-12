# Kanban App - Code Structure

## 📁 Project Organization

The codebase has been refactored following React best practices with a clean separation of concerns:

```
src/
├── components/          # Reusable UI components
│   ├── Column.jsx      # Kanban column component
│   ├── TaskCard.jsx    # Individual task card
│   └── index.js        # Barrel exports
├── hooks/              # Custom React hooks
│   ├── useLocalStorage.js  # localStorage persistence hook
│   ├── useTasks.js     # Task management logic
│   └── index.js        # Barrel exports
├── constants/          # Application constants
│   └── kanbanConstants.js  # Kanban configuration
├── KanbanBoard.jsx     # Main kanban board component
├── App.jsx             # Root application component
└── main.jsx            # Application entry point
```

## 🎯 Key Improvements

### 1. **Custom Hooks**
- `useLocalStorage`: Reusable hook for localStorage persistence with error handling
- `useTasks`: Encapsulates all task management logic (add, delete, move)

### 2. **Component Separation**
- `TaskCard`: Isolated task card component with PropTypes validation
- `Column`: Reusable column component that can render any list of tasks
- `KanbanBoard`: Clean, focused main component

### 3. **Constants Management**
- All configuration values extracted to `kanbanConstants.js`
- Easy to modify column statuses, titles, and default data
- Single source of truth for application constants

### 4. **Code Quality**
- Added PropTypes for type checking
- Improved accessibility with aria-labels
- Clear comments and JSDoc documentation
- Consistent naming conventions
- Better error handling

### 5. **Maintainability**
- Each file has a single responsibility
- Easy to test individual components
- Scalable architecture for future features
- Barrel exports for cleaner imports

## 🚀 Benefits

- **Reusability**: Components and hooks can be used elsewhere
- **Testability**: Each piece can be tested independently
- **Readability**: Clear structure and organization
- **Scalability**: Easy to add new features
- **Type Safety**: PropTypes validation prevents bugs
- **Performance**: Optimized localStorage operations

## 📝 Usage Example

```jsx
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTasks } from './hooks/useTasks';
import { Column, TaskCard } from './components';
import { DEFAULT_TASKS, STORAGE_KEY } from './constants/kanbanConstants';

// Use in any component
const [data, setData] = useLocalStorage(STORAGE_KEY, DEFAULT_TASKS);
```
