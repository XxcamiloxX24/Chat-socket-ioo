const express = require('express');
const auth = require('../middleware/auth');
const Message = require('../models/Message');

module.exports = (io) => {
  const router = express.Router();

  router.post('/', auth(), async (req, res) => {
    try {
      const { chatId, contenido } = req.body;
      const remitente = req.user.id;

      const nuevoMensaje = new Message({
        chat: chatId,
        remitente,
        contenido
      });

      await nuevoMensaje.save();

      // Emitir el mensaje en tiempo real
      io.to(chatId).emit("nuevo_mensaje", {
        _id: nuevoMensaje._id,
        chat: chatId,
        remitente,
        contenido,
        fecha: nuevoMensaje.fecha
      });

      res.json(nuevoMensaje);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Error al crear mensaje" });
    }
  });

  router.get('/:chatId', auth(), async (req, res) => {
    try {
      const { chatId } = req.params;

      const mensajes = await Message.find({ chat: chatId })
        .populate('remitente', 'nombre rol')
        .sort({ fecha: 1 });

      res.json(mensajes);
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Error al obtener mensajes" });
    }
  });

  return router;
};
