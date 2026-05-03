const express = require('express');
const router = express.Router();
const courseService = require('./courseService');

// 1. GET /course - List semua kelas
router.get('/course', async (req, res) => {
  try {
    const courses = await courseService.getAllCourses();
    res.json(courses);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /course/:id - Detail kelas by ID
router.get('/course/:id', async (req, res) => {
  try {
    const course = await courseService.getCourseById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.json(course);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. POST /course - Tambah kelas baru (INSERT)
router.post('/course', async (req, res) => {
  try {
    const { title, instructor } = req.body;
    if (!title || !instructor) {
      return res.status(400).json({ message: "Title and Instructor are required" });
    }
    const newCourse = await courseService.addCourse(req.body);
    res.status(201).json(newCourse);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. PUT /course/:id - Update kelas (Full Update)
router.put('/course/:id', async (req, res) => {
  try {
    const updated = await courseService.updateCourse(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(500).json({ error: error.message });
  }
});

// 5. PATCH /course/:id - Update kelas (Partial Update)
router.patch('/course/:id', async (req, res) => {
  try {
    const updated = await courseService.updateCourse(req.params.id, req.body);
    res.json(updated);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(500).json({ error: error.message });
  }
});

// 6. DELETE /course/:id - Hapus kelas (DELETE)
router.delete('/course/:id', async (req, res) => {
  try {
    await courseService.deleteCourse(req.params.id);
    res.json({ message: "Course deleted successfully" });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;