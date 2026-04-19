const jwt = require('jsonwebtoken');

// Middleware de autenticação para proteger rotas
const auth = (req, res, next) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

// Verificar se o token foi fornecido
  if (!token) {
    return res.status(401).json({ message: 'Acesso negado. Token não fornecido.' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secret');
    req.user = decoded;
    req.token = token;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token inválido.' });
  }
};

module.exports = auth;