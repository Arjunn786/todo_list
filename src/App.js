import React, { useReducer, useState } from 'react';
import './App.css';

// Initial state
const initialState = {
  todos: [],
  filter: 'all' // all, completed, incomplete
};

// Reducer function
const todoReducer = (state, action) => {
  switch (action.type) {
    case 'ADD_TODO':
      return {
        ...state,
        todos: [
          ...state.todos,
          {
            id: Date.now(),
            text: action.payload,
            completed: false
          }
        ]
      };
    
    case 'TOGGLE_TODO':
      return {
        ...state,
        todos: state.todos.map(todo =>
          todo.id === action.payload
            ? { ...todo, completed: !todo.completed }
            : todo
        )
      };
    
    case 'DELETE_TODO':
      return {
        ...state,
        todos: state.todos.filter(todo => todo.id !== action.payload)
      };
    
    case 'SET_FILTER':
      return {
        ...state,
        filter: action.payload
      };
    
    default:
      return state;
  }
};

function App() {
  const [state, dispatch] = useReducer(todoReducer, initialState);
  const [inputText, setInputText] = useState('');

  // Add todo function
  const addTodo = () => {
    if (inputText.trim() !== '') {
      dispatch({ type: 'ADD_TODO', payload: inputText });
      setInputText('');
    }
  };

  // Toggle todo completion
  const toggleTodo = (id) => {
    dispatch({ type: 'TOGGLE_TODO', payload: id });
  };

  // Delete todo
  const deleteTodo = (id) => {
    dispatch({ type: 'DELETE_TODO', payload: id });
  };

  // Set filter
  const setFilter = (filter) => {
    dispatch({ type: 'SET_FILTER', payload: filter });
  };

  // Filter todos based on current filter
  const filteredTodos = state.todos.filter(todo => {
    if (state.filter === 'completed') return todo.completed;
    if (state.filter === 'incomplete') return !todo.completed;
    return true; // 'all'
  });

  return (
    <div className="App">
      <div className="todo-container">
        <h1>Todo List</h1>
        
        {/* Add Todo Section */}
        <div className="add-todo">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Enter a new todo..."
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
          />
          <button onClick={addTodo}>Add Todo</button>
        </div>

        {/* Filter Buttons */}
        <div className="filter-buttons">
          <button 
            className={state.filter === 'all' ? 'active' : ''}
            onClick={() => setFilter('all')}
          >
            All
          </button>
          <button 
            className={state.filter === 'completed' ? 'active' : ''}
            onClick={() => setFilter('completed')}
          >
            Completed
          </button>
          <button 
            className={state.filter === 'incomplete' ? 'active' : ''}
            onClick={() => setFilter('incomplete')}
          >
            Incomplete
          </button>
        </div>

        {/* Todo List */}
        <div className="todo-list">
          {filteredTodos.length === 0 ? (
            <p className="no-todos">No todos to display</p>
          ) : (
            filteredTodos.map(todo => (
              <div key={todo.id} className="todo-item">
                <span
                  className={`todo-text ${todo.completed ? 'completed' : ''}`}
                  onClick={() => toggleTodo(todo.id)}
                >
                  {todo.text}
                </span>
                <button
                  className="delete-btn"
                  onClick={() => deleteTodo(todo.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>

        {/* Todo Stats */}
        <div className="todo-stats">
          <p>Total: {state.todos.length}</p>
          <p>Completed: {state.todos.filter(todo => todo.completed).length}</p>
          <p>Incomplete: {state.todos.filter(todo => !todo.completed).length}</p>
        </div>
      </div>
    </div>
  );
}

export default App;