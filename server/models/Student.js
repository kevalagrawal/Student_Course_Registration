const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const { Schema } = mongoose;

const studentSchema = new Schema({
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, minlength: 8 },
  studentId: { type: String, unique: true },
  phone: { type: String },
  department: {
    type: String,
    enum: ['CS', 'ECE', 'ME', 'Civil', 'MBA', 'BBA', 'Physics', 'Mathematics'],
  },
  yearOfStudy: { type: Number, min: 1, max: 4 },
  dateOfBirth: { type: Date },
  role: { type: String, enum: ['student', 'admin'], default: 'student' },
  enrolledCourses: [{ type: Schema.Types.ObjectId, ref: 'Course' }],
  isActive: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now },
});

studentSchema.pre('save', async function handleStudentSave(next) {
  if (!this.studentId) {
    this.studentId = `STU${Date.now().toString().slice(-6)}`;
  }

  if (this.isModified('password')) {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
  }

  next();
});

studentSchema.methods.toJSON = function toJSON() {
  const obj = this.toObject();
  delete obj.password;
  return obj;
};

module.exports = mongoose.model('Student', studentSchema);

