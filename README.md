# Week 7 Assignment - To-Do List REST API

This project implements the CSE 230 Lesson 7 REST API assignment using Node.js, Express, MongoDB, and Mongoose.

## 1. Requirements

- Node.js and npm
- MongoDB Community Server running locally, or a MongoDB Atlas database
- VS Code (recommended)
- Postman or the VS Code REST Client extension

## 2. Install and configure

1. Extract the ZIP file.
2. Open the extracted `week-7-assignment` folder in VS Code.
3. Open a terminal in that folder.
4. Install the packages:

   ```bash
   npm install
   ```

5. Make a copy of `.env.example` and name the copy `.env`.
6. Open `.env` and set your MongoDB connection string.

For a local MongoDB installation, the example connection string is:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/week7_todo_db
```

For MongoDB Atlas, replace it with the connection string provided by your own Atlas cluster. Replace the username, password, and database details with your own values. Do not upload `.env` to GitHub.

## 3. Start the server

Run:

```bash
npm run dev
```

When the database connection is successful, the terminal displays a MongoDB connection message and the server address:

```text
MongoDB Connected: 127.0.0.1
Server is running at http://localhost:5000
MongoDB connection is ready.
```

The host name may differ when Atlas is used. Keep this terminal running while testing.

Open `http://localhost:5000/` in a browser to check the API health response.

## 4. API endpoint summary

| Method | Endpoint | Purpose | Expected success |
|---|---|---|---|
| POST | `/api/tasks` | Create a task | 201 Created |
| GET | `/api/tasks` | Retrieve all tasks | 200 OK |
| GET | `/api/tasks?completed=true` | Retrieve completed tasks | 200 OK |
| GET | `/api/tasks/:id` | Retrieve one task | 200 OK |
| PUT | `/api/tasks/:id` | Update a task | 200 OK |
| PATCH | `/api/tasks/:id` | Partially update a task | 200 OK |
| DELETE | `/api/tasks/:id` | Delete a task | 200 OK |

The API returns 400 for invalid input and 404 when the requested task does not exist.

## 5. Test with Postman

Import `postman/Week-7-ToDo-API.postman_collection.json` into Postman. Run the requests in order. First create a task, then copy its `_id` from the response and replace `TASK_ID` in the individual read, update, and delete requests.

You can also open `api.http` in VS Code if the REST Client extension is installed. Replace `TASK_ID` with an actual MongoDB ObjectId before sending those requests.

## 6. Project structure

```text
week-7-assignment/
├── config/
│   └── db.js
├── controllers/
│   └── taskController.js
├── middleware/
│   └── errorHandler.js
├── models/
│   └── Task.js
├── postman/
│   └── Week-7-ToDo-API.postman_collection.json
├── routes/
│   └── taskRoutes.js
├── utils/
│   └── asyncHandler.js
├── .env.example
├── .gitignore
├── api.http
├── package.json
├── README.md
└── server.js
```

## 7. Screenshot checklist for the report

Capture your own screenshots after running and testing the project. Do not use sample or edited screenshots as proof.

1. VS Code showing the project folder and file structure.
2. `models/Task.js` showing the schema fields and timestamps.
3. `config/db.js` showing the MongoDB connection code.
4. `server.js` showing JSON middleware, routes, and error middleware.
5. Terminal showing successful MongoDB connection and the running server.
6. Postman POST request and its 201 Created response with the created task.
7. Postman GET all request and its 200 OK response.
8. Postman GET one request and its 200 OK response.
9. Postman PATCH or PUT request and its 200 OK response with updated values.
10. Postman DELETE request and its successful response.
11. Postman validation test showing 400 Bad Request for a missing title.
12. Postman filtering request (`?completed=true`) and its response.

For a concise report, combine related screenshots where they remain readable. Make sure request URLs, HTTP methods, status codes, and JSON responses are visible.

## 8. Walkthrough video (3-5 minutes)

Record your screen while you:
1. Briefly introduce the project and show its folders.
2. Start MongoDB (if using local MongoDB) and run `npm run dev`.
3. Show the successful database connection in the terminal.
4. Create a task and show the 201 response.
5. Retrieve all tasks and one task.
6. Update a task and show the changed data.
7. Delete a task.
8. Show the missing-title 400 response and completed-task filter.

## 9. GitHub submission

Create a public repository on your GitHub account. Upload the project files, but do not upload `.env` or `node_modules`. Include the public repository URL in your report. Before submitting, confirm that the repository opens while signed out or in a private browser window.
