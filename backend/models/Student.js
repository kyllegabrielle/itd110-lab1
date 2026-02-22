const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema({
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, unique: true, trim: true, lowercase: true },
  course:    { type: String, required: true, trim: true },
  allowance: { type: Number, default: 0 }
}, { timestamps: true });

studentSchema.pre('save', function(done) {
  console.log('Saving student: ' + this.name);
  done();
});

module.exports = mongoose.model('Student', studentSchema);