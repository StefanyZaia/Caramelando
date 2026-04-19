const { body } = require('express-validator');

const validateRegister = [
  body('tipo')
    .isIn(['usuario', 'instituicao'])
    .withMessage('Tipo deve ser "usuario" ou "instituicao"'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email inválido'),
  body('senha')
    .isLength({ min: 6 })
    .withMessage('Senha deve ter pelo menos 6 caracteres'),
];

const validateLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Email inválido'),
  body('senha')
    .notEmpty()
    .withMessage('Senha é obrigatória'),
];

const validateAnimal = [
  body('nome')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Nome deve ter entre 1 e 100 caracteres'),
  body('especie')
    .isIn(['Cachorro', 'Gato', 'Outro'])
    .withMessage('Espécie deve ser Cachorro, Gato ou Outro'),
  body('idadeEstimada')
    .isInt({ min: 0, max: 30 })
    .withMessage('Idade estimada deve ser entre 0 e 30 anos'),
  body('porte')
    .isIn(['Pequeno', 'Medio', 'Grande'])
    .withMessage('Porte deve ser Pequeno, Medio ou Grande'),
  body('sexo')
    .isIn(['Macho', 'Femea'])
    .withMessage('Sexo deve ser Macho ou Femea'),
  body('cidade')
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Cidade é obrigatória'),
  body('estado')
    .isLength({ min: 2, max: 2 })
    .withMessage('Estado deve ter 2 caracteres'),
];

const validateUserProfile = [
  body('nomeCompleto')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Nome completo deve ter entre 1 e 100 caracteres'),
  body('email')
    .optional()
    .isEmail()
    .normalizeEmail()
    .withMessage('Email inválido'),
  body('telefone')
    .optional()
    .isMobilePhone('pt-BR')
    .withMessage('Telefone inválido'),
  body('cidade')
    .optional()
    .trim()
    .isLength({ min: 1, max: 100 })
    .withMessage('Cidade deve ter entre 1 e 100 caracteres'),
  body('estado')
    .optional()
    .isLength({ min: 2, max: 2 })
    .withMessage('Estado deve ter 2 caracteres'),
];

module.exports = {
  validateRegister,
  validateLogin,
  validateAnimal,
  validateUserProfile,
};