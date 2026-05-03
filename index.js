const express = require('express');
const courseRoute = require('./courseRoute');

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Basic logging middleware
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

// Register the course routes
app.use('/', courseRoute);

// Welcome route
app.get('/', (req, res) => {
  res.json({ message: "Welcome to EduCourse API" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});

