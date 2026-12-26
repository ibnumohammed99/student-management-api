# Student Management API

A RESTful Student Management API built with **Node.js** and **Express.js**. This project demonstrates CRUD operations, request handling, input validation, and error handling.

## Features

- Create a new student.
- Retrieve all students.
- Retrieve a student by ID.
- Update student information.
- Delete a student.
- Validate incoming data and student IDs.
- Handle missing students and malformed JSON.
- Return consistent JSON responses and HTTP status codes.
- Log incoming HTTP requests.

## Technologies

- Node.js
- Express.js
- JavaScript
- REST API
- JSON

## Installation

Clone the repository:

```bash
git clone https://github.com/ibnumohammed99/student-management-api.git
```

Navigate into the project directory:

```bash
cd student-management-api
```

Install dependencies:

```bash
npm install
```

## Running the Application

Start the server:

```bash
npm start
```

For development with automatic server restarts:

```bash
npm run dev
```

The API runs at:

```text
http://localhost:5000
```

## API Endpoints

| Method | Endpoint            | Description              |
| ------ | ------------------- | ------------------------ |
| GET    | `/`                 | Welcome message          |
| POST   | `/api/students`     | Create a student         |
| GET    | `/api/students`     | Retrieve all students    |
| GET    | `/api/students/:id` | Retrieve a student by ID |
| PUT    | `/api/students/:id` | Update a student         |
| DELETE | `/api/students/:id` | Delete a student         |

## Example Requests

### 1. Create a Student

**POST** `/api/students`

Request body:

```json
{
  "name": "Ahmed Mohammed",
  "email": "ahmed@example.com"
}
```

### 2. Retrieve All Students

**GET** `/api/students`

### 3. Retrieve a Student

**GET** `/api/students/1`

### 4. Update a Student

**PUT** `/api/students/1`

Request body:

```json
{
  "name": "Ahmed Mohammed",
  "email": "ahmed.new@example.com"
}
```

### 5. Delete a Student

**DELETE** `/api/students/1`

## Response Format

Successful responses:

```json
{
  "status": "success",
  "message": "Student created successfully",
  "data": {
    "id": 1,
    "name": "Ahmed Mohammed",
    "email": "ahmed@example.com"
  }
}
```

Error responses:

```json
{
  "status": "error",
  "message": "Student not found"
}
```

## HTTP Status Codes

| Status Code | Description           |
| ----------- | --------------------- |
| 200         | OK                    |
| 201         | Created               |
| 400         | Bad Request           |
| 404         | Not Found             |
| 500         | Internal Server Error |

## Testing

The API endpoints were tested using PowerShell's `Invoke-RestMethod` to verify CRUD operations, input validation, and error handling.

## Data Storage

This project currently uses an in-memory JavaScript array for student storage. Therefore, student records are reset whenever the server restarts.

A database can be integrated in a future version for persistent storage.

## Author

**Miftahudin Mohammed**

Computer Science and Engineering Student

GitHub: [@ibnumohammed99](https://github.com/ibnumohammed99)

---

Built as part of the CSEC-ASTU Backend Development Bootcamp.
