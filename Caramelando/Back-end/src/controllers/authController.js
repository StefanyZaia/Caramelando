const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Institution = require('../models/Institution');

const registerAccount = async (req, res) => {
  try {
    const { tipo, ...payload } = req.body;

    // Verificar se email já existe
    const existingUser = await User.findOne({ email: payload.email });
    const existingInstitution = await Institution.findOne({ email: payload.email });

    if (existingUser || existingInstitution) {
      return res.status(409).json({ message: 'Já existe uma conta cadastrada com este e-mail.' });
    }

    if (tipo === 'instituicao') {
      // Verificar CNPJ
      const existingCnpj = await Institution.findOne({ cnpj: payload.cnpj });
      if (existingCnpj) {
        return res.status(409).json({ message: 'Já existe uma instituição cadastrada com este CNPJ.' });
      }

      const institution = new Institution(payload);
      await institution.save();

      const token = jwt.sign(
        { id: institution._id, tipo: 'instituicao' },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        message: 'Instituição cadastrada com sucesso.',
        token,
        user: {
          id: institution._id,
          tipo: 'instituicao',
          nome: institution.razaoSocial,
          email: institution.email,
          statusCadastro: institution.statusCadastro,
        },
      });
    } else {
      const user = new User(payload);
      await user.save();

      const token = jwt.sign(
        { id: user._id, tipo: 'usuario' },
        process.env.JWT_SECRET || 'secret',
        { expiresIn: '7d' }
      );

      return res.status(201).json({
        message: 'Conta criada com sucesso.',
        token,
        user: {
          id: user._id,
          tipo: 'usuario',
          nome: user.nomeCompleto,
          email: user.email,
        },
      });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno do servidor.' });
  }
};

const loginAccount = async (req, res) => {
  try {
    const { email, senha } = req.body;

    // Verificar instituição
    let account = await Institution.findOne({ email });
    let tipo = 'instituicao';

    if (!account) {
      account = await User.findOne({ email });
      tipo = 'usuario';
    }

    if (!account) {
      return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
    }

    const isPasswordValid = await account.comparePassword(senha);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'E-mail ou senha inválidos.' });
    }

    const token = jwt.sign(
      { id: account._id, tipo },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    );

    // Preparar resposta do usuário com base no tipo de conta
    const userResponse = tipo === 'instituicao'
      ? {
          id: account._id,
          tipo: 'instituicao',
          nome: account.razaoSocial,
          email: account.email,
          statusCadastro: account.statusCadastro,
        }
      : {
          id: account._id,
          tipo: 'usuario',
          nome: account.nomeCompleto,
          email: account.email,
          telefone: account.telefone || '',
          cidade: account.cidade || '',
          estado: account.estado || '',
          bio: account.bio || '',
          preferenciaAdocao: account.preferenciaAdocao || '',
        };

    res.json({ token, user: userResponse });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno do servidor.' });
  }
};

module.exports = {
  registerAccount,
  loginAccount,
};