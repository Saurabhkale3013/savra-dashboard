// Main entry point — Express server start hota hai yahan se
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const teacherRoutes = require('./routes/teachers');

const app = express();

// Middleware — JSON data parse karne ke liye aur CORS allow karne ke liye
app.use(cors());
app.use(express.json());

// Sab API routes /api/teachers se start honge
app.use('/api/teachers', teacherRoutes);

// MongoDB se connect karo
mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB connected!');
    // Server start karo
    app.listen(process.env.PORT || 5000, () => {
      console.log(`🚀 Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => console.error('❌ MongoDB Error:', err));