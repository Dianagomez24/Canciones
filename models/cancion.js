const mongoose = require('mongoose');

const cancionSchema = new mongoose.Schema({
  nombre: {
    type: String,
    required: true,
    trim: true,
    minlength: 1,
    maxlength: 200
  }
}, { timestamps: true });

module.exports = mongoose.model('Cancion', cancionSchema);