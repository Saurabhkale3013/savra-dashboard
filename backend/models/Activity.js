// Ye define karta hai ki MongoDB mein data ka structure kaisa hoga
const mongoose = require('mongoose');

const activitySchema = new mongoose.Schema({
  teacher_id: { type: String, required: true },
  teacher_name: { type: String, required: true },
  grade: { type: Number, required: true },
  subject: { type: String, required: true },
  // activity_type: "Lesson Plan", "Quiz", ya "Question Paper"
  activity_type: { type: String, required: true },
  created_at: { type: Date, required: true }
});

// DUPLICATE HANDLING (Hidden twist!) 
// Ek hi teacher, ek hi activity_type, ek hi created_at — duplicate nahi aayega
activitySchema.index(
  { teacher_id: 1, activity_type: 1, created_at: 1 },
  { unique: true }
);

module.exports = mongoose.model('Activity', activitySchema);