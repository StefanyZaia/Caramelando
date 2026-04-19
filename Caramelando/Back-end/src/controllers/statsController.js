const Animal = require('../models/Animal');
const Institution = require('../models/Institution');

// Retorna as estatísticas gerais da plataforma, como número total de animais, adoções e instituições
const getPlatformStats = async (req, res) => {
  try {
    const animals = await Animal.find();
    const institutions = await Institution.find();

    res.json({
      totalAnimals: animals.length,
      totalAdoptions: animals.filter((animal) => animal.status === 'ADOTADO').length,
      totalInstitutions: institutions.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao buscar estatísticas da plataforma.' });
  }
};

module.exports = {
  getPlatformStats,
};
