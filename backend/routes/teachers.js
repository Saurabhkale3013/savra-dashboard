// Sab API routes yahan hain
const express = require('express');
const router = express.Router();
const Activity = require('../models/Activity');

// ✅ API 1: Sab teachers ki list aur unka total count
// GET /api/teachers/stats
router.get('/stats', async (req, res) => {
  try {
    // MongoDB aggregation — teacher ke hisab se group karo aur count karo
    const stats = await Activity.aggregate([
      {
        $group: {
          _id: { teacher_id: '$teacher_id', teacher_name: '$teacher_name' },
          total: { $sum: 1 },
          // Conditionally count karo har activity type
          lessons: {
            $sum: { $cond: [{ $eq: ['$activity_type', 'Lesson Plan'] }, 1, 0] }
          },
          quizzes: {
            $sum: { $cond: [{ $eq: ['$activity_type', 'Quiz'] }, 1, 0] }
          },
          questionPapers: {
            $sum: { $cond: [{ $eq: ['$activity_type', 'Question Paper'] }, 1, 0] }
          }
        }
      },
      // Clean format mein output do
      {
        $project: {
          _id: 0,
          teacher_id: '$_id.teacher_id',
          teacher_name: '$_id.teacher_name',
          total: 1,
          lessons: 1,
          quizzes: 1,
          questionPapers: 1
        }
      },
      { $sort: { teacher_name: 1 } }
    ]);

    res.json(stats);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ API 2: Weekly activity data (chart ke liye)
// GET /api/teachers/weekly
router.get('/weekly', async (req, res) => {
  try {
    const weekly = await Activity.aggregate([
      {
        $group: {
          // Date se sirf weekday nikalo (Mon, Tue, Wed...)
          _id: { $dayOfWeek: '$created_at' }, // 1=Sun, 2=Mon, ... 7=Sat
          count: { $sum: 1 }
        }
      },
      { $sort: { '_id': 1 } }
    ]);

    // Day number ko name mein convert karo
    const dayNames = ['', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    const result = weekly.map(item => ({
      day: dayNames[item._id],
      count: item.count
    }));

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ✅ API 3: Ek specific teacher ki detail
// GET /api/teachers/:id
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Sirf us teacher ka data lo
    const activities = await Activity.find({ teacher_id: id });

    if (activities.length === 0) {
      return res.status(404).json({ error: 'Teacher not found' });
    }

    // Teacher ka naam
    const teacher_name = activities[0].teacher_name;

    // Counts calculate karo
    const lessons = activities.filter(a => a.activity_type === 'Lesson Plan').length;
    const quizzes = activities.filter(a => a.activity_type === 'Quiz').length;
    const questionPapers = activities.filter(a => a.activity_type === 'Question Paper').length;

    // Subjects aur grades nikalo
    const subjects = [...new Set(activities.map(a => a.subject))];
    const grades = [...new Set(activities.map(a => a.grade))].sort();

    // Recent 5 activities
    const recent = activities
      .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
      .slice(0, 5)
      .map(a => ({
        activity_type: a.activity_type,
        subject: a.subject,
        grade: a.grade,
        created_at: a.created_at
      }));

    res.json({
      teacher_id: id,
      teacher_name,
      lessons,
      quizzes,
      questionPapers,
      total: activities.length,
      subjects,
      grades,
      recent
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;