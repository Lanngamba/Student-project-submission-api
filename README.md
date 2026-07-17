# Student Project Submission Management REST API

A clean, professional REST API built with **Node.js**, **Express.js**, and **MongoDB (Mongoose)** for managing student project submissions. Supports full CRUD operations, status filtering, technology-based search, validation, and centralized error handling.

---

## Project Description

This API allows administrators and students to manage academic project submissions. Each submission stores student details, project information, technology stack, submission date, and approval status. The API returns consistent JSON responses and uses proper HTTP status codes throughout.

---

## Folder Structure

```
project/
│
├── app.js                          # Application entry point
├── package.json                    # Dependencies and scripts
├── .env                            # Environment variables
├── .gitignore
│
├── config/
│   └── db.js                       # MongoDB connection
│
├── models/
│   └── ProjectSubmission.js        # Mongoose schema and model
│
├── controllers/
│   └── projectController.js        # Request handlers
│
├── routes/
│   └── projectRoutes.js            # API route definitions
│
├── middleware/
│   ├── validation.js               # express-validator rules
│   ├── errorHandler.js             # Centralized error handling
│   └── requestLogger.js            # Request logging middleware
│
└── README.md
```

---

## Installation

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or later recommended)
- [MongoDB](https://www.mongodb.com/) installed and running locally

### MongoDB Setup

1. Install MongoDB Community Edition for your operating system.
2. Start the MongoDB service:

   **Windows:**
   ```bash
   net start MongoDB
   ```

   **macOS (Homebrew):**
   ```bash
   brew services start mongodb-community
   ```

   **Linux:**
   ```bash
   sudo systemctl start mongod
   ```

3. Verify MongoDB is running on `mongodb://127.0.0.1:27017`.

### Environment Variables

Create a `.env` file in the project root (already included):

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/projectSubmissionDB
```

| Variable      | Description                          | Default                                      |
|---------------|--------------------------------------|----------------------------------------------|
| `PORT`        | Server port                          | `5000`                                       |
| `MONGODB_URI` | MongoDB connection string            | `mongodb://127.0.0.1:27017/projectSubmissionDB` |

### Install Dependencies

```bash
npm install
```

### Run the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

You should see:
```
MongoDB Connected: 127.0.0.1
Server running on port 5000
```

---

## API Endpoints

| Method | Endpoint                              | Description                              |
|--------|---------------------------------------|------------------------------------------|
| POST   | `/api/projects`                       | Create a new project submission          |
| GET    | `/api/projects`                       | Get all project submissions              |
| GET    | `/api/projects/:id`                   | Get one project by ID                    |
| PUT    | `/api/projects/:id`                   | Update a complete project submission     |
| PATCH  | `/api/projects/:id/status`            | Update only `projectStatus`              |
| DELETE | `/api/projects/:id`                   | Delete a project submission              |
| GET    | `/api/projects/status/:status`        | Get projects by status                   |
| GET    | `/api/projects/technology/:technology`| Get projects by technology               |

### Valid `projectStatus` Values

- `Pending`
- `Submitted`
- `Approved`
- `Rejected`

---

## Example Requests & Responses

### 1. Create Project — `POST /api/projects`

**Request:**
```json
{
  "studentName": "Rahul Sharma",
  "registrationNumber": "12345678",
  "projectTitle": "Library Management System",
  "technologyUsed": "Node.js",
  "submissionDate": "2026-07-15",
  "projectStatus": "Pending"
}
```

**Response (201 Created):**
```json
{
  "success": true,
  "message": "Project created successfully",
  "data": {
    "_id": "6790abc123def45678901234",
    "studentName": "Rahul Sharma",
    "registrationNumber": "12345678",
    "projectTitle": "Library Management System",
    "technologyUsed": "Node.js",
    "submissionDate": "2026-07-15T00:00:00.000Z",
    "projectStatus": "Pending",
    "createdAt": "2026-07-16T10:00:00.000Z",
    "updatedAt": "2026-07-16T10:00:00.000Z"
  }
}
```

---

### 2. Get All Projects — `GET /api/projects`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Projects retrieved successfully",
  "data": [
    {
      "_id": "6790abc123def45678901234",
      "studentName": "Rahul Sharma",
      "registrationNumber": "12345678",
      "projectTitle": "Library Management System",
      "technologyUsed": "Node.js",
      "submissionDate": "2026-07-15T00:00:00.000Z",
      "projectStatus": "Pending",
      "createdAt": "2026-07-16T10:00:00.000Z",
      "updatedAt": "2026-07-16T10:00:00.000Z"
    }
  ]
}
```

---

### 3. Get Project by ID — `GET /api/projects/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Project retrieved successfully",
  "data": { ... }
}
```

**Response (404 Not Found):**
```json
{
  "success": false,
  "message": "Project not found"
}
```

---

### 4. Update Project — `PUT /api/projects/:id`

**Request:**
```json
{
  "studentName": "Rahul Sharma",
  "registrationNumber": "12345678",
  "projectTitle": "Advanced Library Management System",
  "technologyUsed": "Node.js",
  "submissionDate": "2026-07-15",
  "projectStatus": "Submitted"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Project updated successfully",
  "data": { ... }
}
```

---

### 5. Update Status Only — `PATCH /api/projects/:id/status`

**Request:**
```json
{
  "projectStatus": "Approved"
}
```

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Project status updated successfully",
  "data": { ... }
}
```

---

### 6. Delete Project — `DELETE /api/projects/:id`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Project deleted successfully"
}
```

---

### 7. Get Projects by Status — `GET /api/projects/status/Approved`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Projects with status 'Approved' retrieved successfully",
  "data": [ ... ]
}
```

---

### 8. Get Projects by Technology — `GET /api/projects/technology/Node.js`

**Response (200 OK):**
```json
{
  "success": true,
  "message": "Projects using 'Node.js' retrieved successfully",
  "data": [ ... ]
}
```

---

## Error Responses

### Validation Error (400 Bad Request)
```json
{
  "success": false,
  "message": "Project title is required"
}
```

### Duplicate Registration Number (409 Conflict)
```json
{
  "success": false,
  "message": "Duplicate value for registrationNumber. Registration number must be unique"
}
```

### Invalid ObjectId (400 Bad Request)
```json
{
  "success": false,
  "message": "Invalid project ID"
}
```

### Route Not Found (404)
```json
{
  "success": false,
  "message": "Route not found: GET /api/unknown"
}
```

---

## Postman Testing Instructions

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Open Postman** and create a new collection named `Project Submission API`.

3. **Set base URL:** `http://localhost:5000`

4. **Test each endpoint in order:**

   | # | Method | URL | Body |
   |---|--------|-----|------|
   | 1 | POST   | `http://localhost:5000/api/projects` | JSON body (see example above) |
   | 2 | GET    | `http://localhost:5000/api/projects` | — |
   | 3 | GET    | `http://localhost:5000/api/projects/<id>` | — |
   | 4 | PUT    | `http://localhost:5000/api/projects/<id>` | Full JSON body |
   | 5 | PATCH  | `http://localhost:5000/api/projects/<id>/status` | `{ "projectStatus": "Approved" }` |
   | 6 | DELETE | `http://localhost:5000/api/projects/<id>` | — |
   | 7 | GET    | `http://localhost:5000/api/projects/status/Approved` | — |
   | 8 | GET    | `http://localhost:5000/api/projects/technology/Node.js` | — |

5. **For POST, PUT, and PATCH requests:**
   - Go to the **Body** tab
   - Select **raw**
   - Choose **JSON** from the dropdown
   - Paste the request JSON

6. **Copy the `_id`** from the create response and use it in subsequent requests.

7. **Test validation:** Send a POST request with an empty `projectTitle` and confirm you receive a `400` response.

8. **Test duplicate:** Create two projects with the same `registrationNumber` and confirm you receive a `409` response.

---

## HTTP Status Codes Used

| Code | Meaning              |
|------|----------------------|
| 200  | OK                   |
| 201  | Created              |
| 400  | Bad Request          |
| 404  | Not Found            |
| 409  | Conflict             |
| 500  | Internal Server Error|

---

## License

ISC
