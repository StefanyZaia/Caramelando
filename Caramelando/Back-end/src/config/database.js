const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Para desenvolvimento local, você pode usar MongoDB Atlas (gratuito)
    // ou instalar MongoDB localmente
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/caramelando', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('✅ Conectado ao MongoDB');
  } catch (error) {
    console.error('❌ Erro ao conectar ao MongoDB:', error.message);
    console.log('\n💡 Para resolver:');
    console.log('1. Instale MongoDB localmente OU');
    console.log('2. Use MongoDB Atlas (nuvem gratuita):');
    console.log('   - Acesse: https://cloud.mongodb.com');
    console.log('   - Crie conta gratuita');
    console.log('   - Crie um cluster');
    console.log('   - Copie a connection string');
    console.log('   - Cole no .env como MONGODB_URI');
    process.exit(1);
  }
};

module.exports = connectDB;