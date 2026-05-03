const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

// SELECT: Ambil semua data
const getAllCourses = async () => {
  try {
    return await prisma.course.findMany();
  } catch (error) {
    throw error;
  }
};

// SELECT by ID: Ambil data spesifik
const getCourseById = async (id) => {
  try {
    return await prisma.course.findUnique({
      where: { id: parseInt(id) },
    });
  } catch (error) {
    throw error;
  }
};

// INSERT (ADD): Tambah data baru
const addCourse = async (data) => {
  try {
    return await prisma.course.create({
      data: {
        title: data.title,
        description: data.description,
        instructor: data.instructor
      },
    });
  } catch (error) {
    throw error;
  }
};

// UPDATE: Ubah data spesifik (by id)
const updateCourse = async (id, data) => {
  try {
    return await prisma.course.update({
      where: { id: parseInt(id) },
      data: data,
    });
  } catch (error) {
    throw error;
  }
};

// DELETE: Hapus data spesifik (by id)
const deleteCourse = async (id) => {
  try {
    return await prisma.course.delete({
      where: { id: parseInt(id) },
    });
  } catch (error) {
    throw error;
  }
};

module.exports = {
  getAllCourses,
  getCourseById,
  addCourse,
  updateCourse,
  deleteCourse,
};