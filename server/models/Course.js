const mongoose = require('mongoose');

const { Schema } = mongoose;

const courseSchema = new Schema({
  courseCode: { type: String, required: true, unique: true, uppercase: true, trim: true },
  courseName: { type: String, required: true, trim: true },
  description: { type: String, default: '' },
  department: {
    type: String,
    required: true,
    enum: ['CS', 'ECE', 'ME', 'Civil', 'MBA', 'BBA', 'Physics', 'Mathematics'],
  },
  instructor: { type: String, required: true },
  creditHours: { type: Number, required: true, min: 1, max: 6 },
  capacity: { type: Number, required: true, min: 1 },
  enrolledCount: { type: Number, default: 0 },
  schedule: { type: String },
  startDate: { type: Date },
  endDate: { type: Date },
  status: { type: String, enum: ['active', 'inactive'], default: 'active' },
  createdAt: { type: Date, default: Date.now },
});

courseSchema.virtual('seatsAvailable').get(function seatsAvailable() {
  return this.capacity - this.enrolledCount;
});

courseSchema.virtual('isFull').get(function isFull() {
  return this.enrolledCount >= this.capacity;
});

courseSchema.set('toJSON', { virtuals: true });
courseSchema.set('toObject', { virtuals: true });

module.exports = mongoose.model('Course', courseSchema);

