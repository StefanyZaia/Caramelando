const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const institutionSchema = new mongoose.Schema({
  razaoSocial: {
    type: String,
    required: true,
  },
  cnpj: {
    type: String,
    required: true,
    unique: true,
  },
  estado: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  senha: {
    type: String,
    required: true,
  },
  documentoVerificacao: {
    type: String,
    required: true,
  },
  statusCadastro: {
    type: String,
    enum: ['EM_ANALISE', 'APROVADO', 'REJEITADO'],
    default: 'EM_ANALISE',
  },
  tipo: {
    type: String,
    default: 'instituicao',
  },
}, {
  timestamps: true,
});

// Gera um valor aleatório e cria um hash da senha antes de salvar
institutionSchema.pre('save', async function(next) {
  if (!this.isModified('senha')) return next();

  const salt = await bcrypt.genSalt(10);
  this.senha = await bcrypt.hash(this.senha, salt);
  next();
});

// Compara a senha fornecida com o hash armazenado
institutionSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.senha);
};

module.exports = mongoose.model('Institution', institutionSchema);