const User = require('../models/User');
const Institution = require('../models/Institution');

// Permite que um usuário atualize seu perfil
const updateUserProfile = async (req, res) => {
  try {
    const { id } = req.params;
    if (req.user.id !== id) {
      return res.status(403).json({ message: 'Você só pode atualizar seu próprio perfil.' });
    }

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'Usuário não encontrado.' });
    }

    const emailInUseByUser = await User.findOne({ email: req.body.email, _id: { $ne: id } });
    const emailInUseByInstitution = await Institution.findOne({ email: req.body.email });

    if (emailInUseByUser || emailInUseByInstitution) {
      return res.status(409).json({ message: 'Já existe outra conta usando este e-mail.' });
    }

    user.nomeCompleto = req.body.nomeCompleto || user.nomeCompleto;
    user.email = req.body.email || user.email;
    user.telefone = req.body.telefone || user.telefone;
    user.cidade = req.body.cidade || user.cidade;
    user.estado = req.body.estado || user.estado;
    user.bio = req.body.bio || user.bio;
    user.preferenciaAdocao = req.body.preferenciaAdocao || user.preferenciaAdocao;

    await user.save();

    res.json({
      token: req.token || null,
      user: {
        id: user._id,
        tipo: 'usuario',
        nome: user.nomeCompleto,
        email: user.email,
        telefone: user.telefone || '',
        cidade: user.cidade || '',
        estado: user.estado || '',
        bio: user.bio || '',
        preferenciaAdocao: user.preferenciaAdocao || '',
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao atualizar perfil.' });
  }
};

module.exports = {
  updateUserProfile,
};
