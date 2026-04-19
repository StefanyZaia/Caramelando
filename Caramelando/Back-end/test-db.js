const mongoose = require('mongoose');
require('dotenv').config();

async function testConnection() {
  try {
    console.log('🔄 Testando conexão com MongoDB...');

    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caramelando', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log('✅ Conexão bem-sucedida!');
    console.log('📊 Estado da conexão:', mongoose.connection.readyState);
    console.log('🏠 Banco:', mongoose.connection.name);

    await mongoose.disconnect();
    console.log('🔌 Desconectado com sucesso');

  } catch (error) {
    console.error('❌ Erro na conexão:', error.message);
    console.log('\n💡 Verifique:');
    console.log('1. MongoDB está rodando?');
    console.log('2. A string de conexão está correta no .env?');
    console.log('3. O IP está liberado no MongoDB Atlas?');
  }
}

testConnection();