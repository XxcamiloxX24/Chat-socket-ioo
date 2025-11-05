const jwt = require('jsonwebtoken');

module.exports = (roles = []) => {
  return (req, res, next) => {
    const token = req.header('Authorization')?.replace("Bearer ", "");
    if (!token) return res.status(401).json({ message: "No token" });

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = decoded;

      if (roles.length && !roles.includes(decoded.rol)) {
        return res.status(403).json({ message: "No autorizado" });
      }

      next();
    } catch (err) {
      res.status(401).json({ message: "Token inválido" });
    }
  };
};
