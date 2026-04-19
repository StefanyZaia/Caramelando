const mongoose = require('mongoose');
const User = require('./src/models/User');
const Institution = require('./src/models/Institution');
const Animal = require('./src/models/Animal');
require('dotenv').config();

const seedData = async () => {
  try {
    console.log('🌱 Populando banco com dados de teste...');

    // Dados de teste baseados no front-end
    const testInstitution = {
      razaoSocial: "ONG Patinhas Solidarias",
      cnpj: "12.345.678/0001-90",
      estado: "MS",
      email: "contato@patinhas.org",
      senha: "123456",
      documentoVerificacao: "estatuto-social.pdf",
      statusCadastro: "APROVADO", // Mudando para APROVADO para poder criar animais
    };

    const testUser = {
      nomeCompleto: "Ana Souza",
      email: "ana@email.com",
      senha: "123456",
      telefone: "(67) 99999-8888",
      cidade: "Campo Grande",
      estado: "MS",
      bio: "Apaixonada por animais, com interesse em adocao responsavel e apoio a ONGs locais.",
      preferenciaAdocao: "Cachorros de porte pequeno e medio",
    };

    // Criar instituição
    const institution = new Institution(testInstitution);
    await institution.save();
    console.log('✅ Instituição criada:', institution.razaoSocial);

    // Criar usuário
    const user = new User(testUser);
    await user.save();
    console.log('✅ Usuário criado:', user.nomeCompleto);

    // Criar animais
    const testAnimals = [
      {
        nome: "Thor",
        especie: "Cachorro",
        idadeEstimada: 2,
        porte: "Medio",
        sexo: "Macho",
        status: "DISPONIVEL",
        castrado: true,
        vacinado: true,
        descricao: "Muito brincalhao, sociavel e adora criancas.",
        fotosUrl: [
          "https://images.unsplash.com/photo-1543466835-00a7907e9de1?w=900",
        ],
        contatoWhatsapp: "5567999999999",
        cidade: "Campo Grande",
        estado: "MS",
        instituicaoId: institution._id,
        instituicaoNome: institution.razaoSocial,
      },
      {
        nome: "Luna",
        especie: "Gato",
        idadeEstimada: 1,
        porte: "Pequeno",
        sexo: "Femea",
        status: "DISPONIVEL",
        castrado: true,
        vacinado: true,
        descricao: "Calma, se adapta bem a apartamento e gosta de colo.",
        fotosUrl: [
          "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=900",
        ],
        contatoWhatsapp: "5567977777777",
        cidade: "Campo Grande",
        estado: "MS",
        instituicaoId: institution._id,
        instituicaoNome: institution.razaoSocial,
      },
      {
        nome: "Rex",
        especie: "Cachorro",
        idadeEstimada: 3,
        porte: "Grande",
        sexo: "Macho",
        status: "ADOTADO",
        castrado: false,
        vacinado: true,
        descricao: "Energico e protetor, precisa de dono experiente.",
        fotosUrl: [
          "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=900",
        ],
        contatoWhatsapp: "5567999888888",
        cidade: "Dourados",
        estado: "MS",
        instituicaoId: institution._id,
        instituicaoNome: institution.razaoSocial,
      },
    ];

    for (const animalData of testAnimals) {
      const animal = new Animal(animalData);
      await animal.save();
      console.log('✅ Animal criado:', animal.nome);
    }

    console.log('\n🎉 Dados de teste populados com sucesso!');
    console.log('\n📋 Credenciais de teste:');
    console.log('🏢 Instituição:');
    console.log('   Email: contato@patinhas.org');
    console.log('   Senha: 123456');
    console.log('👤 Usuário:');
    console.log('   Email: ana@email.com');
    console.log('   Senha: 123456');

  } catch (error) {
    console.error('❌ Erro ao popular banco:', error);
  } finally {
    mongoose.disconnect();
  }
};

// Executar apenas se chamado diretamente
if (require.main === module) {
  seedData();
}

module.exports = seedData;