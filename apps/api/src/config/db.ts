import mongoose from 'mongoose';
import Redis from 'ioredis';
import dotenv from 'dotenv';

dotenv.config();

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI as string);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${(error as Error).message}`);
    process.exit(1);
  }
};

export const redisConnection = new Redis(process.env.REDIS_URL as string, {
  maxRetriesPerRequest: null,
});

redisConnection.on('connect', () => {
  console.log('Redis Connected');
});

redisConnection.on('error', (err) => {
  console.error('Redis Error:', err);
});
