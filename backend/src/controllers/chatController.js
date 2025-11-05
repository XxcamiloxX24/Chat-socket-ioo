const Chat = require('../models/Chat');
const User = require('../models/User');

// Crear un nuevo chat entre psicólogo y paciente
exports.crearChat = async (req, res) => {
  try {
    const { psicologoId, pacienteId } = req.body;

    // Verificar si ya existe un chat entre ambos
    const chatExistente = await Chat.findOne({ psicologo: psicologoId, paciente: pacienteId });
    if (chatExistente) return res.json(chatExistente);

    const nuevoChat = new Chat({ psicologo: psicologoId, paciente: pacienteId, mensajes: [] });
    await nuevoChat.save();
    res.json(nuevoChat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obtener todos los chats de un psicólogo
exports.obtenerChatsPsicologo = async (req, res) => {
  try {
    const { psicologoId } = req.params;
    const chats = await Chat.find({ psicologo: psicologoId })
      .populate('paciente', 'nombre email');
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Obtener chat de un paciente
exports.obtenerChatPaciente = async (req, res) => {
  try {
    const { pacienteId } = req.params;
    const chat = await Chat.findOne({ paciente: pacienteId })
      .populate('psicologo', 'nombre email');
    res.json(chat);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.ObtenerChatDelUsuario = async (req, res) => {
  try {
    const userId = req.user.id;
    const rol = req.user.rol;

    let chats;

    if (rol === "psicologo") {
      chats = await Chat.find({ psicologo: userId })
        .populate("paciente", "nombre rol");
    } else {
      chats = await Chat.find({ paciente: userId })
        .populate("psicologo", "nombre rol");
    }

    res.json(chats);

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error al obtener chats" });
  }
};

