const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  rol: { type: String, enum: ['psicologo', 'paciente'], required: true },
  psicologoAsignado: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // solo para pacientes
});

module.exports = mongoose.model('User', userSchema);
