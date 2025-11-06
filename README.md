# Todo List App using useReducer

A simple React Todo List application built with useReducer for state management.

## Features

- ✅ Add new todos
- ✅ Toggle todo completion status
- ✅ Delete todos
- ✅ Filter todos (All, Completed, Incomplete)
- ✅ Strike-through styling for completed todos
- ✅ Todo statistics display
- ✅ Responsive design

## State Management

This app uses `useReducer` for all state management instead of `useState`. The reducer handles:

- `ADD_TODO` - Adds a new todo with unique ID
- `TOGGLE_TODO` - Toggles completion status
- `DELETE_TODO` - Removes a todo by ID
- `SET_FILTER` - Changes the current filter

## How to Run

1. Navigate to the project directory:
   ```bash
   cd todo_list
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## Project Structure

```
todo_list/
├── public/
│   └── index.html
├── src/
│   ├── App.js          # Main component with useReducer logic
│   ├── App.css         # Styling for the application
│   ├── index.js        # React DOM rendering
│   └── index.css       # Base styles
├── package.json        # Dependencies and scripts
└── README.md          # This file
```

## Usage

1. **Add Todo**: Type in the input field and click "Add Todo" or press Enter
2. **Toggle Completion**: Click on any todo text to mark it as complete/incomplete
3. **Delete Todo**: Click the "Delete" button next to any todo
4. **Filter Todos**: Use the filter buttons to view All, Completed, or Incomplete todos

## Bonus Features Implemented

- ✅ Filter functionality (All, Completed, Incomplete)
- ✅ Filter state managed through the same reducer
- ✅ Todo statistics showing total, completed, and incomplete counts
- ✅ Responsive design for mobile devices

## Technologies Used

- React 18
- useReducer Hook
- CSS3
- Modern JavaScript (ES6+)