const express = require("express");

const app = express();

const PORT = 5000;

// Middleware: Parse incoming JSON
app.use(express.json());

// GET route
app.get("/", (req, res) => {
  res.status(200).json({
    message: "Welcome to Student Management API!",
    status: "success",
  });
});

// POST route
app.post("/api/students", (req, res) => {
  const student = req.body;

  console.log(student);

  res.status(201).json({
    message: "Student created successfully",
    data: student,
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
