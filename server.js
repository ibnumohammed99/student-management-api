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

// UPDATE STUDENT
app.put("/api/students/:id", (req, res) => {
  const studentId = Number(req.params.id);
  const { name, email } = req.body;

  // Validate required fields
  if (!name || !email) {
    return res.status(400).json({
      status: "error",
      message: "Name and email are required",
    });
  }

  // Find student index
  const studentIndex = students.findIndex(
    (student) => student.id === studentId,
  );

  // Check if student exists
  if (studentIndex === -1) {
    return res.status(404).json({
      status: "error",
      message: "Student not found",
    });
  }

  // Update student
  students[studentIndex] = {
    id: studentId,
    name,
    email,
  };

  // Send response
  res.status(200).json({
    status: "success",
    message: "Student updated successfully",
    data: students[studentIndex],
  });
});

// DELETE STUDENT
app.delete("/api/students/:id", (req, res) => {
  const studentId = Number(req.params.id);

  // Find student index
  const studentIndex = students.findIndex(
    (student) => student.id === studentId,
  );

  // Check if student exists
  if (studentIndex === -1) {
    return res.status(404).json({
      status: "error",
      message: "Student not found",
    });
  }

  // Remove student
  students.splice(studentIndex, 1);

  // Send response
  res.status(200).json({
    status: "success",
    message: "Student deleted successfully",
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
