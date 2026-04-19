const express = require('express');
const { registerAccount, loginAccount } = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../middleware/validation');
const { validationResult } = require('express-validator');

const router = express.Router();

// Middleware para tratar erros de validação
const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      message: 'Dados inválidos',
      errors: errors.array()
    });
  }
  next();
};

router.post('/register', validateRegister, handleValidationErrors, registerAccount);
router.post('/login', validateLogin, handleValidationErrors, loginAccount);

module.exports = router;