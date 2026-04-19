const Animal = require('../models/Animal');
const Institution = require('../models/Institution');

// Recebe os filtros de busca e retorna os animais correspondentes
const getAnimals = async (req, res) => {
  try {
    const { search, especie, status } = req.query;
    const query = {};

    if (search) {
      const regex = new RegExp(search, 'i');
      query.$or = [
        { nome: regex },
        { especie: regex },
        { cidade: regex },
      ];
    }

    if (especie) {
      query.especie = especie;
    }

    if (status) {
      query.status = status;
    }

    const animals = await Animal.find(query).sort({ createdAt: -1 });
    res.json(animals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao buscar animais.' });
  }
};

// Retorna os detalhes de um animal específico
const getAnimalById = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ message: 'Animal não encontrado.' });
    }
    res.json(animal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao buscar animal.' });
  }
};

// Retorna os animais cadastrados por uma instituição específica
const getInstitutionAnimals = async (req, res) => {
  try {
    const instituicaoId = req.query.institutionId || req.user?.id;
    if (!instituicaoId) {
      return res.status(400).json({ message: 'ID da instituição não informado.' });
    }

    const animals = await Animal.find({ instituicaoId });
    res.json(animals);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao buscar animais da instituição.' });
  }
};

// Permite que uma instituição cadastre um novo animal para adoção
const createAnimal = async (req, res) => {
  try {
    if (req.user.tipo !== 'instituicao') {
      return res.status(403).json({ message: 'Apenas instituições podem cadastrar animais.' });
    }

    const institution = await Institution.findById(req.user.id);
    if (!institution) {
      return res.status(404).json({ message: 'Instituição não encontrada.' });
    }

    const newAnimal = new Animal({
      ...req.body,
      instituicaoId: institution._id,
      instituicaoNome: institution.razaoSocial,
    });

    await newAnimal.save();
    res.status(201).json(newAnimal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao cadastrar animal.' });
  }
};


// Permite que uma instituição atualize os detalhes de um animal que ela cadastrou
const updateAnimal = async (req, res) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) {
      return res.status(404).json({ message: 'Animal não encontrado.' });
    }

    // Verificar se o usuário é a instituição que cadastrou o animal
    if (animal.instituicaoId.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Você não tem permissão para atualizar este animal.' });
    }

    Object.assign(animal, req.body);
    await animal.save();
    res.json(animal);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Erro interno ao atualizar animal.' });
  }
};

// Exportar as funções para serem usadas nas rotas
module.exports = {
  getAnimals,
  getAnimalById,
  getInstitutionAnimals,
  createAnimal,
  updateAnimal,
};
