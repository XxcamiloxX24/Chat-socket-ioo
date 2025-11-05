const mongoose = require('mongoose');

const chatSchema = new mongoose.Schema({
  psicologo: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  paciente: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }
});

module.exports = mongoose.model('Chat', chatSchema);
