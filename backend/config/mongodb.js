import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB_NAME;

const missingMongoEnv = [
  ["MONGODB_URI", uri],
  ["MONGODB_DB_NAME", dbName],
]
  .filter(([, value]) => !value)
  .map(([name]) => name);

if (missingMongoEnv.length > 0) {
  console.error(
    `Missing required environment variable(s): ${missingMongoEnv.join(", ")}. ` +
      "Copy backend/.env.example to backend/.env and fill in your own values, then restart the backend."
  );
  process.exit(1);
}

mongoose.connect(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  dbName: dbName,
});

const db = mongoose.connection;

db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', () => {
  console.log('Connected to MongoDB');
});

export default db;