const Chat = require('../models/Chat');
const Message = require('../models/Message');

module.exports = (io) => {
  io.on('connection', (socket) => {
    console.log('🟢 Conectado:', socket.id);

    socket.on('join_room', (chatId) => {
      socket.join(chatId);
      console.log(`✅ Usuario ${socket.id} se unió a la sala ${chatId}`);
    });

    socket.on('send_message', async ({ chatId, remitente, contenido }) => {
      try {
        const message = await Message.create({
          chat: chatId,
          remitente,
          contenido
        });

        io.to(chatId).emit('receive_message', {
          _id: message._id,
          remitente,
          contenido,
          fecha: message.fecha
        });


      } catch (err) {
        console.log('❌ Error al guardar mensaje:', err.message);
      }
    });

    socket.on('disconnect', () => {
      console.log('🔴 Desconectado:', socket.id);
    });
  });
};
