const mongoose = require('mongoose');

const animalSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },
  especie: {
    type: String,
    required: true,
  },
  idadeEstimada: {
    type: Number,
    required: true,
  },
  porte: {
    type: String,
    required: true,
  },
  sexo: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ['DISPONIVEL', 'ADOTADO', 'EM_TRATAMENTO'],
    default: 'DISPONIVEL',
  },
  castrado: {
    type: Boolean,
    default: false,
  },
  vacinado: {
    type: Boolean,
    default: false,
  },
  descricao: {
    type: String,
    default: '',
  },
  fotosUrl: {
    type: [String],
    default: [],
  },
  instituicaoId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Institution',
    required: true,
  },
  instituicaoNome: {
    type: String,
    required: true,
  },
  contatoWhatsapp: {
    type: String,
    default: '',
  },
  cidade: {
    type: String,
    default: '',
  },
  estado: {
    type: String,
    default: '',
  },
}, {
  timestamps: true,
});

module.exports = mongoose.model('Animal', animalSchema);
