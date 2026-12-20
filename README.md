# Personal Task Manager

A simple full-stack task manager for creating, editing, filtering, and completing personal tasks. The React interface communicates with an Express REST API, which stores tasks in MongoDB.

## Features

- Create, edit, and delete tasks
- Mark tasks as completed or pending
- Filter tasks by all, completed, or pending
- View total, completed, and pending counts
- Validate required task titles and descriptions
- Responsive interface for desktop and mobile

## Technologies

- **Frontend:** React 18, React Router, Vite, Axios, CSS
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB

## Architecture

```mermaid
flowchart LR
  User --> React["React UI (Vite)"]
  React -->|HTTP / JSON| API["Express REST API"]
  API -->|Mongoose| DB[(MongoDB)]
```

The frontend runs on port `5173` and calls the backend at `http://localhost:5000/api`. The backend connects to MongoDB using `MONGODB_URI`.

## Requirements

- Node.js 20.19 or later
- npm
- MongoDB locally or a MongoDB Atlas connection string

## Installation

Clone the repository and install dependencies in both applications:

```powershell
git clone https://github.com/OmkarSaragadam/personal-task-manager.git
cd personal-task-manager
cd backend
npm install
cd ../frontend
npm install
```

Create `backend/.env` (or copy `backend/.env.example`) and configure the database:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/personal-task-manager
PORT=5000
```

For MongoDB Atlas, use your own connection string for `MONGODB_URI`. Do not commit credentials or `.env` files.

## Run the application

Start the backend in one terminal:

```powershell
cd backend
npm run dev
```

Start the frontend in a second terminal:

```powershell
cd frontend
npm run dev
```

Open [http://localhost:5173](http://localhost:5173). The API health check is available at [http://localhost:5000](http://localhost:5000).

## Short demonstration

1. Add a task with a title and description; it appears in the list and the total/pending counts update.
2. Select **Mark as completed**. The card status changes to **Completed** and the summary counts update.
3. Use the filter dropdown to show only completed or pending tasks.
4. Edit a task and save it, or delete it to remove it from the list.

## Screenshots

### Dashboard and task summary

![Task manager dashboard showing total, completed, and pending counts](screenshots/dashboard.png)

### Task list with completed and pending statuses

![Task list showing task descriptions, completion status, and actions](screenshots/task-list.png)

### Adding a task

![Add task form filled with a project submission task](screenshots/add-task-form.png)

### Task after submission

![Task list after adding the project submission task](screenshots/task-added.png)

## API endpoints

| Method | Endpoint | Purpose |
| --- | --- | --- |
| `GET` | `/` | API health check |
| `GET` | `/api/tasks` | List tasks |
| `POST` | `/api/tasks` | Create a task |
| `PUT` | `/api/tasks/:id` | Edit task details |
| `PUT` | `/api/tasks/:id/toggle` | Toggle completion |
| `DELETE` | `/api/tasks/:id` | Delete a task |
| `GET` | `/api/tasks/stats` | Get task counts |

## Validation

Build the frontend with:

```powershell
cd frontend
npm run build
```

The API can also be exercised with a REST client or `curl` while both MongoDB and the backend are running.

## AI development experience (Code0)

Code0 was used as an AI development assistant to help build and verify this application. Specific tasks included:

1. Setting up and troubleshooting the React/Vite frontend and Express/MongoDB backend.
2. Implementing the task CRUD API and connecting frontend requests to the backend.
3. Adding completion toggling, completed/pending filters, and task statistics.
4. Debugging integration issues found while running the app, including dependencies, missing app entry files, and task ID handling.
5. Building the frontend and checking task creation, editing, completion, filtering, deletion, and API statistics.

AI-generated changes were reviewed and validated by building the frontend and exercising the running application.

## Author

Name: Saragadam Omkar Eswar
