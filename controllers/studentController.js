const { dbQuery } = require('../db');
// POST /api/students
async function createStudent(req, res) {
try {
const { firstName, lastName, phone, email } = req.body;
if (!firstName || !lastName) {
return res.status(400).json({ message: 'First and last name are required.' });
}
const sql = `
INSERT INTO students (first_name, last_name, phone, email)
VALUES (?, ?, ?, ?)
`;
const result = await dbQuery (sql, [firstName, lastName, phone, email]);
res.status(201).json({
message: 'Student created',
studentId: result.insertId,
});
} catch (err) {
console.error('Error creating student:', err);
res.status(500).json({ message: 'Server error' });
}
}

12

// GET /api/students
async function getAllStudents(req, res) {
try {
const sql = `
SELECT id, first_name AS firstName, last_name AS lastName, phone, email
FROM students
`;
const rows = await dbQuery (sql);
res.json(rows);
} catch (err) {
console.error('Error fetching students:', err);
res.status(500).json({ message: 'Server error' });
}
}
// GET /api/students/:id
async function getSingleStudent(req, res) {
try {
const { id } = req.params;
const sql = `
SELECT id, first_name AS firstName, last_name AS lastName, phone, email
FROM students
WHERE id = ?
`;
const rows = await dbQuery (sql, [id]);
if (rows.length === 0) {
return res.status(404).json({ message: 'Student not found' });
}
res.json(rows[0]);
} catch (err) {
console.error('Error fetching student:', err);
res.status(500).json({ message: 'Server error' });
}
}
module.exports = {
createStudent,
getAllStudents,
getSingleStudent,
};