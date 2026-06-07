const mongoose = require('mongoose');
const { MongoMemoryServer } = require('mongodb-memory-server');

const connectDB = async () => {
  let mongoUri = process.env.MONGO_URI;
  let isMemory = false;

  const startMemoryServer = async () => {
    const memoryServer = await MongoMemoryServer.create();
    mongoUri = memoryServer.getUri();
    isMemory = true;
  };

  if (!mongoUri) {
    console.warn('MONGO_URI not set. Using in-memory MongoDB for development.');
    await startMemoryServer();
  }

  try {
    const conn = await mongoose.connect(mongoUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB connected: ${conn.connection.host}${isMemory ? ' (in-memory)' : ''}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    if (!isMemory) {
      console.warn('Falling back to in-memory MongoDB.');
      await startMemoryServer();
      const conn = await mongoose.connect(mongoUri, {
        useNewUrlParser: true,
        useUnifiedTopology: true,
      });
      console.log(`MongoDB connected: ${conn.connection.host} (in-memory)`);
    } else {
      process.exit(1);
    }
  }
};

module.exports = connectDB;
