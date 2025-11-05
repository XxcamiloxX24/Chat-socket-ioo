const User = require('../models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// Registro de usuario
exports.register = async (req, res) => {
  try {
    const { nombre, email, password, rol, psicologoAsignado } = req.body;

    const existe = await User.findOne({ email });
    if (existe) return res.status(400).json({ message: 'El usuario ya existe' });

    const hashed = await bcrypt.hash(password, 10);

    const nuevoUsuario = new User({
      nombre,
      email,
      password: hashed,
      rol,
      psicologoAsignado: rol === 'paciente' ? psicologoAsignado : null
    });

    await nuevoUsuario.save();

    res.json({ message: 'Usuario registrado correctamente' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Login de usuario
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const usuario = await User.findOne({ email });
    if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });

    const match = await bcrypt.compare(password, usuario.password);
    if (!match) return res.status(401).json({ message: 'Contraseña incorrecta' });

    const token = jwt.sign(
      { id: usuario._id, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    res.json({
      token,
      usuario: {
        id: usuario._id,
        nombre: usuario.nombre,
        rol: usuario.rol,
        psicologoAsignado: usuario.psicologoAsignado
      }
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
