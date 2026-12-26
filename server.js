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
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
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

// GET ALL STUDENTS
app.get("/api/students", (req, res) => {
  res.status(200).json({
    status: "success",
    results: students.length,
    data: students,
  });
});

// GET STUDENT BY ID
app.get("/api/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  const student = students.find((student) => student.id === studentId);

  if (!student) {
    return res.status(404).json({
      status: "error",
      message: "Student not found",
    });
  }

  res.status(200).json({
    status: "success",
    data: student,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
