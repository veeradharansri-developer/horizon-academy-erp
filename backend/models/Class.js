const mongoose = require('mongoose');

const classSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Please add a class name (e.g. 1st Standard, 10th Standard)'],
      trim: true,
    },
    section: {
      type: String,
      required: [true, 'Please add a section (e.g. A, B)'],
      trim: true,
    },
    classTeacher: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Teacher',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Class', classSchema);
