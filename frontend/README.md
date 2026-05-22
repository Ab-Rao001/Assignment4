# Frontend Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start the Development Server
```bash
npm start
```

The application will automatically open in your browser at **http://localhost:3000**

## Available Scripts

```bash
# Start development server
npm start

# Build for production
npm build

# Run tests
npm test

# Eject configuration (not recommended)
npm eject
```

## How the Frontend Works

1. **App.js** - Main component that manages tasks state
2. **AddTaskForm.js** - Component for adding new tasks
3. **TaskList.js** - Component that displays all tasks
4. **TaskItem.js** - Individual task component with delete button
5. **App.css** - All styling for the application

## API Communication

The frontend communicates with the backend using **Axios**:

- **Base URL**: `http://localhost:5000` (configured in package.json proxy)
- **Endpoints used**:
  - `GET /tasks` - Fetch all tasks
  - `POST /tasks` - Create new task
  - `DELETE /tasks/:id` - Delete task

## Features

### Loading State
- Shows "Loading tasks..." message while fetching from API
- Provides feedback to user during data loading

### Error Handling
- Displays error messages if API calls fail
- User can retry by refreshing the page
- Errors include helpful messages

### Task Management
- Add tasks with input validation
- Delete tasks with confirmation dialog
- Tasks display creation date and time
- No external UI library - uses pure CSS

### Responsive Design
- Mobile-friendly layout
- Adapts to different screen sizes
- Touch-friendly buttons

## Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/
│   │   ├── AddTaskForm.js  # Add task form
│   │   ├── TaskList.js     # Task list container
│   │   └── TaskItem.js     # Individual task item
│   ├── App.js              # Main app component
│   ├── App.css             # All styling
│   └── index.js            # React entry point
├── package.json            # Dependencies
└── README.md              # This file
```

## Environment Setup

The frontend is configured to:
- Run on **port 3000**
- Proxy API calls to **http://localhost:5000** (backend)
- Use React 18 and modern JavaScript

## Troubleshooting

**Port 3000 is already in use:**
- The terminal will ask if you want to run on another port
- Press `Y` to use the next available port

**Backend not connecting:**
- Ensure backend is running on port 5000
- Check browser console (F12) for errors
- Verify network requests in Network tab

**Module not found errors:**
- Delete `node_modules` folder
- Delete `package-lock.json` file
- Run `npm install` again

**Styling not loading:**
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh the page (Ctrl+Shift+R on Windows, Cmd+Shift+R on Mac)

## Browser Support

Works on all modern browsers:
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Uses React hooks for state management
- Efficient re-rendering with proper dependencies
- CSS animations for smooth transitions
- Minimal bundle size

---

See main README.md for full project documentation.
