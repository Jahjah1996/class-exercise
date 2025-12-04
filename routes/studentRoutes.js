const express = require('express');
const router = express.Router();
const {
createStudent,
getAllStudents,
getSingleStudent,
} = require('../controllers/studentController');
// /api/students
router.post('/', createStudent);
router.get('/', getAllStudents);
router.get('/:id', getSingleStudent);
module.exports = router;