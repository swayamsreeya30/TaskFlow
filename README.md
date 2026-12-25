
# TaskFlow – Task Management Application

## 1. Project Description

TaskFlow is a simple task management application developed using the MERN stack. It helps users organize their daily work by creating, updating, completing and deleting tasks.

The main purpose of this project is to make task management simple and organized.

## 2. Features

- Create new tasks.
- View all saved tasks.
- Edit existing tasks.
- Delete tasks.
- Mark tasks as completed.
- Set task priority (High, Medium, Low).
- Add task descriptions and due dates.
- Filter tasks based on status.
- Store task information in MongoDB.
- Validate user inputs and handle errors.

## 3. Technologies Used

- React.js – Frontend
- Node.js – Backend runtime
- Express.js – Backend API
- MongoDB – Database
- Mongoose – Database management
- CSS – Dashboard styling
- VS Code – Development environment
- Code0 – AI-assisted development extension

## 4. Application Architecture

TaskFlow follows a client-server architecture.

1. React provides the user interface.
2. The frontend sends HTTP requests to the backend.
3. Express.js handles API requests.
4. Node.js runs the backend application.
5. Mongoose communicates with MongoDB.
6. MongoDB stores the task information.
7. The backend sends responses to the frontend.

## 5. Project Folder Structure

TaskFlow/
- backend/
  - config/
  - models/
  - routes/
  - server.js
- frontend/
  - src/
  - public/
  - package.json
- README.md
- .gitignore

## 6. Installation and Setup

### Prerequisites

- Node.js
- npm
- MongoDB database
- VS Code

### Backend Setup

Open PowerShell:

cd backend

npm install

Create a .env file in the backend folder and add the environment variables required by your backend configuration.

Example (adjust variable names to match your code):

MONGO_URI=your_mongodb_connection_string
PORT=5000

Start the backend:

npm run dev

### Frontend Setup

Open another terminal:

cd frontend

npm install

npm run dev

Open the local URL displayed by Vite in your browser.

## 7. Application Usage

1. Open the TaskFlow dashboard.
2. Enter a task title and description.
3. Select priority and due date.
4. Click Add Task.
5. Edit, complete or delete tasks as required.
6. Use the filter to view tasks by status.

## 8. Testing

The following application workflows were tested:

- Creating tasks.
- Editing tasks.
- Completing tasks.
- Deleting tasks.
- Refreshing and retrieving saved tasks.
- Filtering tasks.
- Validating empty task titles.
- Checking application errors.

## 9. AI Development Experience – Code0

Code0 was used as a development assistant during selected parts of the project.

The tool helped with understanding code, exploring implementation approaches and troubleshooting.

All suggested changes were reviewed and tested before being included in the application.

### Development Activities

Add 3–5 actual activities here, including the task, how Code0 helped, what you checked independently and the final result.

## 10. Screenshots

Screenshots of the working TaskFlow dashboard and its main features are included in the project repository.

## 11. Future Improvements

- User authentication.
- User-specific task management.
- Task reminders.
- Improved dashboard analytics.

---

Developed as part of the Software Developer Intern Technical Assessment at Frigga Cloud Labs.
