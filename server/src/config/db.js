import mongoose from 'mongoose';

let connected = false;

export async function connectDB(uri) {
  if (!uri) {
    console.log('[db] MONGO_URI not set - running without a database.');
    return false;
  }
  try {
    await mongoose.connect(uri);
    connected = true;
    console.log('[db] MongoDB connected');
  } catch (err) {
    console.error('[db] Connection failed:', err.message);
  }
  return connected;
}

export const isDBConnected = () => connected;
