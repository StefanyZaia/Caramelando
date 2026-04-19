const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { validateUserProfile } = require('../middleware/validation');
const { validationResult } = require('express-validator');
const { updateUserProfile } = require('../controllers/userController');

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

router.put('/:id', auth, validateUserProfile, handleValidationErrors, updateUserProfile);

module.exports = router;
