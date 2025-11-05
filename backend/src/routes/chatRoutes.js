const express = require('express');
const router = express.Router();
const { crearChat, obtenerChatsPsicologo, obtenerChatPaciente, ObtenerChatDelUsuario } = require('../controllers/chatController');

const auth = require('../middleware/auth');

router.post('/', auth(['psicologo']), crearChat);
router.get('/psicologo/:psicologoId', auth(['psicologo']), obtenerChatsPsicologo);
router.get('/paciente/:pacienteId', auth(['paciente']), obtenerChatPaciente);
router.get('/', auth(), ObtenerChatDelUsuario);



module.exports = router;
