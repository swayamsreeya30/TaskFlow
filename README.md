# TaskFlow – Task Management Application

## 1. About the Project

TaskFlow is a task management application I developed using the MERN stack. The idea behind this project is to make it easier to keep track of daily work in one place.

Users can add tasks, update their details, set priorities and due dates, and mark tasks as completed when they are finished. They can also filter tasks to see which ones are still pending and which have been completed.

The application uses MongoDB to store task information so that saved tasks can be loaded again when the application is opened.

## 2. Features

TaskFlow includes the following features:

- Add new tasks with a title and description.
- View all available tasks.
- Edit task details.
- Delete tasks.
- Mark tasks as completed or reopen them.
- Choose a priority: High, Medium, or Low.
- Set a due date for a task.
- Filter tasks by All, Pending, and Completed.
- View the total number of tasks, pending tasks, and completed tasks.
- Store task information in MongoDB.
- Display validation messages for incorrect or missing input.
- Use the dashboard on different screen sizes.

## 3. Technologies Used

| Technology | How it is used |
|---|---|
| React.js | Building the frontend and dashboard |
| JavaScript | Application functionality |
| Node.js | Running the backend |
| Express.js | Creating the REST API |
| MongoDB Atlas | Storing task information |
| Mongoose | Working with MongoDB data |
| CSS | Styling the application |
| Vite | Running and building the frontend |
| Git and GitHub | Managing and hosting the project code |
| VS Code | Writing and managing the code |
| Code0 | Reviewing the project and identifying possible improvements |

## 4. How the Application Works

TaskFlow uses a client-server structure. The frontend and backend communicate through API requests.

Here is how the application works:

1. The user performs an action on the React dashboard, such as adding or editing a task.
2. React sends a request to the backend.
3. Express receives the request and processes it.
4. Mongoose handles the database operation.
5. MongoDB stores or retrieves the task information.
6. The backend sends a response to the frontend.
7. React updates the dashboard with the latest information.

**Application flow:**

React Frontend → Express REST API → Node.js Backend → Mongoose → MongoDB

The frontend currently communicates with the backend using:

`http://localhost:5000/api/tasks`

**Note:** This version does not have user login or separate user accounts. Tasks are stored in a shared database collection.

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
│   ├── .env
│   ├── .env.example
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

The `.env` file is used for local database configuration. It is excluded from Git so that connection details are not uploaded to the public repository. The `.env.example` file provides a template for the required settings.

## 6. How to Run the Project

### Requirements

Before running the project, make sure you have:

- Node.js and npm installed.
- A MongoDB Atlas account or another MongoDB instance.
- Visual Studio Code or another code editor.
- Git installed.

### Step 1: Download the project

Open PowerShell and run:

```bash
git clone https://github.com/swayamsreeya30/TaskFlow.git
cd TaskFlow
```

### Step 2: Set up the backend

Open a terminal and run:

```powershell
cd backend
npm install
```

Create a `.env` file inside the backend folder and add your MongoDB connection details:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the example value with your actual MongoDB connection string.

If you are using MongoDB Atlas, check that your database user has the required permissions and that your current IP address is allowed under Network Access.

Start the backend:

```powershell
npm run dev
```

The backend uses port 5000.

### Step 3: Set up the frontend

Open another terminal from the main TaskFlow folder and run:

```powershell
cd frontend
npm install
npm run dev
```

Vite will display a local URL in the terminal. Open that URL in your browser to use TaskFlow.

Keep both terminals running while using the application.

## 7. Using TaskFlow

1. Open the application in your browser.
2. Enter a title for your task.
3. Add a description if needed.
4. Select a priority.
5. Choose a due date if required.
6. Click **Add Task**.
7. Use **Edit** to change the task details.
8. Select **Complete** when you finish a task.
9. Use **Reopen** if you want to move a completed task back to Pending.
10. Use **Delete** to remove a task.
11. Select a status filter to view all, pending, or completed tasks.

## 8. Testing

I manually checked the main task management features during development.

The following operations were tested:

- Adding a new task.
- Editing an existing task.
- Marking a task as completed.
- Deleting a task.
- Refreshing the browser and checking saved tasks.
- Filtering tasks by status.
- Checking the validation for an empty task title.
- Checking the browser console for errors.

During the code review, some additional cases were also identified for attention:

- Entering an invalid task ID.
- Requesting a task that does not exist.
- Sending incomplete or invalid task information.
- Handling backend or database connection failures.
- Clearing an existing due date.
- Sending malformed API requests.

These additional cases were identified during review and should not be considered passed tests unless they are tested separately.

**Database note:** Task storage and retrieval depend on a successful MongoDB connection. A working Atlas connection should be confirmed by creating a task and checking that it is still available after refreshing the application.

## 9. Use of Code0 During Development

I used Code0 to review the TaskFlow project and get suggestions about areas that could be improved.

I mainly used it for the following activities:

1. **Understanding the project:** Reviewing the folder structure and understanding how the frontend, backend, and database work together.
2. **Backend review:** Checking the API routes, task operations, input validation, and error handling.
3. **Database review:** Reviewing the MongoDB connection setup, Mongoose model, and environment configuration.
4. **Frontend review:** Checking the dashboard, API communication, task actions, and filtering features.
5. **Testing suggestions:** Getting ideas for additional test cases and possible edge cases.
6. **README review:** Checking the project documentation and setup instructions.

Code0 was used for suggestions and code review. I reviewed its recommendations rather than automatically applying them.

## 10. Application Screenshots

### TaskFlow Dashboard

![TaskFlow Dashboard](screenshots/Screenshot%202026-12-25%20155450.png)

### TaskFlow Dashboard – Additional View

![TaskFlow Additional View](screenshots/Screenshot%202026-12-25%20155544.png)

## 11. Possible Improvements

There are a few features I would like to add in future versions:

- User registration and login.
- Separate task lists for different users.
- Task reminders and notifications.
- Search and sorting options.
- More dashboard statistics.
- Online deployment so users can access the application without running it locally.

## 12. Conclusion

Building TaskFlow gave me an opportunity to work with the different parts of a MERN stack application. I worked on the React dashboard, backend APIs, database integration, and the main task management operations.

The project helped me understand how the frontend communicates with the backend and how information is stored and retrieved from a database.

---

**Project developed as part of the Software Developer Intern Technical Assessment at Frigga Cloud Labs.**