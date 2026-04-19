const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const { validateAnimal } = require('../middleware/validation');
const { validationResult } = require('express-validator');
const {
  getAnimals,
  getAnimalById,
  getInstitutionAnimals,
  createAnimal,
  updateAnimal,
} = require('../controllers/animalController');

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

router.get('/institution', auth, getInstitutionAnimals);
router.get('/', getAnimals);
router.get('/:id', getAnimalById);
router.post('/', auth, validateAnimal, handleValidationErrors, createAnimal);
router.put('/:id', auth, validateAnimal, handleValidationErrors, updateAnimal);

module.exports = router;
