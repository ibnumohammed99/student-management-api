const express = require("express");

const app = express();
const PORT = 5000;

// In-memory student storage
let students = [];
let nextId = 1;

// Middleware: Parse incoming JSON
app.use(express.json());

// Middleware: Log incoming requests
app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

// Welcome route
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "Welcome to Student Management API!",
  });
});

// CREATE STUDENT
app.post("/api/students", (req, res) => {
  const { name, email } = req.body;

  // Validate required fields
  if (!name || !email) {
    return res.status(400).json({
      status: "error",
      message: "Name and email are required",
    });
  }

  // Create student object
  const newStudent = {
    id: nextId++,
    name,
    email,
  };

  // Store student
  students.push(newStudent);

  // Send response
  res.status(201).json({
    status: "success",
    message: "Student created successfully",
    data: newStudent,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
