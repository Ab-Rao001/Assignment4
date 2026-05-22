# Backend Setup Instructions

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Create .env File
Create a `.env` file in the backend folder (copy from `.env.example`):

**For Local MongoDB:**
```
MONGODB_URI=mongodb://localhost:27017/task-manager
PORT=5000
NODE_ENV=development
```

**For MongoDB Atlas (Cloud):**
```
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/task-manager
PORT=5000
NODE_ENV=development
```

### 3. Start the Server

**For production:**
```bash
npm start
```

**For development (with auto-reload):**
```bash
npm run dev
```

Server will run on: **http://localhost:5000**

## Testing the API

You can test the API using curl, Postman, or Insomnia.

### Test GET /tasks
```bash
curl http://localhost:5000/tasks
```

### Test POST /tasks
```bash
curl -X POST http://localhost:5000/tasks \
  -H "Content-Type: application/json" \
  -d "{\"title\":\"My First Task\"}"
```

### Test DELETE /tasks/:id
```bash
curl -X DELETE http://localhost:5000/tasks/[TASK_ID]
```

## Project Structure

- `server.js` - Main Express server file
- `config/db.js` - MongoDB connection configuration
- `models/Task.js` - Task database schema
- `routes/taskRoutes.js` - API route handlers
- `package.json` - Dependencies and scripts
- `.env.example` - Environment variables template

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| MONGODB_URI | MongoDB connection string | mongodb://localhost:27017/task-manager |
| PORT | Server port | 5000 |
| NODE_ENV | Environment (development/production) | development |

## Troubleshooting

**Port 5000 is already in use:**
- Change PORT in .env to 5001, 5002, etc.
- Or kill the process using port 5000

**MongoDB connection failed:**
- Ensure MongoDB service is running
- Check your MONGODB_URI is correct
- For Atlas, whitelist your IP address

**CORS error from frontend:**
- This is handled - backend has CORS enabled
- Make sure frontend proxy in package.json points to http://localhost:5000

---

See main README.md for full project documentation.
