const express = require('express');
const cors = require('cors');
require('dotenv').config();
const studentRoutes = require('./routes/studentRoutes');
const app = express();
// 1) Enable CORS so Angular can call this API
app.use(
cors({
origin: process.env.FRONTEND_ORIGIN || 'http://localhost:4200',
})
);
// 2) Parse JSON bodies for POST requests (very important for req.body)
app.use(express.json());
// 3) Mount student routes
app.use('/api/students', studentRoutes);
const port = process.env.PORT || 4000;
app.listen(port, () => {
console.log(`Server running on port ${port}`);
});