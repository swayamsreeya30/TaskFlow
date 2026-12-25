# TaskFlow – Task Management Application

## 1. Project Description

TaskFlow is a simple task management application developed using the MERN stack. It helps users organize and manage their daily tasks through a clean and user-friendly dashboard.

Users can create, view, update, complete, and delete tasks while managing their priorities and due dates. Task information is stored in MongoDB, allowing saved tasks to be retrieved when the application is reopened.

## 2. Features

- Create new tasks.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed or reopen them.
- Set task priority (High, Medium, Low).
- Add task descriptions and due dates.
- Filter tasks by All, Pending, and Completed status.
- Display total, pending, and completed task statistics.
- Store task information in MongoDB.
- Validate user inputs and display error messages.
- Responsive dashboard layout.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React.js | Frontend user interface |
| Node.js | Backend runtime environment |
| Express.js | Backend REST API |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modelling |
| CSS | Dashboard styling |
| Vite | Frontend development and build tool |
| JavaScript | Application development |
| Git and GitHub | Version control and source code hosting |
| Code0 | AI-assisted code review and development support |
| VS Code | Development environment |

## 4. Application Architecture

TaskFlow follows a client-server architecture.

1. React.js provides the user interface and dashboard.
2. The frontend sends HTTP requests to the backend.
3. Express.js receives and handles API requests.
4. Node.js runs the backend application.
5. Mongoose manages communication between the backend and MongoDB.
6. MongoDB stores task information in the database.
7. The backend returns responses to the frontend.
8. React updates the dashboard using the latest task information.

### Application Workflow

React Frontend → Express REST API → Node.js Backend → Mongoose → MongoDB

The frontend communicates with the backend through the following local API address:

`http://localhost:5000/api/tasks`

**Note:** The current application does not include user authentication or separate user accounts. Tasks are stored in a shared collection.

## 5. Project Folder Structure

```text
TaskFlow/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── models/
│   │   └── Task.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── .env                  # Local environment configuration
│   ├── .env.example          # Environment variable template
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── screenshots/
│   ├── Screenshot 2026-12-25 155450.png
│   └── Screenshot 2026-12-25 155544.png
│
├── .gitignore
└── README.md
```

The `.env` file contains local configuration and is excluded from Git to protect sensitive information.

## 6. Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or another MongoDB instance
- Visual Studio Code
- Git

### Step 1: Clone the Repository

```bash
git clone https://github.com/swayamsreeya30/TaskFlow.git
cd TaskFlow
```

### Step 2: Backend Setup

Open a terminal and run:

```powershell
cd backend
npm install
```

Create a `.env` file inside the backend folder and configure the required environment variables.

Example:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the placeholder with your own MongoDB connection string.

Make sure your MongoDB Atlas database user has the required permissions and your current IP address is allowed under Network Access.

Start the backend:

```powershell
npm run dev
```

The backend runs on port 5000.

### Step 3: Frontend Setup

Open a second terminal:

```powershell
cd frontend
npm install
npm run dev
```

Vite displays a local development URL in the terminal.

Open that URL in your browser to access the TaskFlow dashboard.

**Important:** Keep both backend and frontend terminals running while using the application.

## 7. Application Usage

1. Open the TaskFlow dashboard in your browser.
2. Enter a task title and description.
3. Select the task priority.
4. Choose a due date if required.
5. Click **Add Task** to save the task.
6. Click **Edit** to modify an existing task.
7. Click **Complete** to mark a task as completed.
8. Use **Reopen** to move a completed task back to Pending.
9. Click **Delete** to remove a task after confirmation.
10. Use the status filters to view All, Pending, or Completed tasks.

## 8. Testing

The following application workflows were manually exercised during development:

- Creating new tasks.
- Editing existing tasks.
- Completing tasks.
- Deleting tasks.
- Refreshing the browser and checking saved tasks.
- Filtering tasks by status.
- Validating empty task titles.
- Checking browser console errors.

Additional edge cases identified during code review include:

- Invalid task IDs.
- Missing task records.
- Invalid task information.
- Backend API failures.
- MongoDB connection failures.
- Removing an existing due date.
- Malformed API requests.

**Testing note:** The project does not currently include a dedicated automated backend test suite. The MongoDB Atlas connection was successfully established during final verification. Task data is stored in MongoDB and retrieved by the application.

## 9. AI-Assisted Development Experience – Code0

Code0 was used as an AI-assisted development and code review tool during the development of TaskFlow.

The following activities were performed with its assistance:

1. **Project Understanding:** Reviewed the existing project structure and understood how React, Express, Node.js, Mongoose, and MongoDB work together.

2. **Backend Code Review:** Reviewed REST API endpoints, CRUD operations, request validation, and error handling.

3. **Database Review:** Examined MongoDB connection configuration, Mongoose schema, database operations, and environment variable protection.

4. **Frontend Code Review:** Reviewed React components, dashboard functionality, API integration, task management, and filtering.

5. **Testing and Documentation:** Prepared additional testing scenarios, identified possible edge cases, and reviewed the README for accuracy.

Code0's suggestions were treated as recommendations and were not automatically applied. The developer reviewed the suggestions and independently tested the application workflows.

## 10. Screenshots

### TaskFlow Dashboard

![TaskFlow Dashboard](screenshots/Screenshot%202026-12-25%20155450.png)

### TaskFlow Dashboard – Additional View

![TaskFlow Additional View](screenshots/Screenshot%202026-12-25%20155544.png)

## 11. Future Improvements

The following features can be added in future versions:

- User authentication and authorization.
- User-specific task management.
- Task reminders and notifications.
- Improved dashboard analytics.
- Search and sorting functionality.
- Deployment for online access.

## 12. Conclusion

TaskFlow demonstrates the implementation of a full-stack task management application using the MERN stack. It provides essential task management functionality through a simple dashboard, REST API integration, and MongoDB database storage.

The project helped demonstrate practical knowledge of frontend development, backend API development, database integration, and application testing.

---

**Developed as part of the Software Developer Intern Technical Assessment at Frigga Cloud Labs.**