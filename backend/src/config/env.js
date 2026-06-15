import dotenv from 'dotenv';
dotenv.config();

export const ENV = {
  PORT:        process.env.PORT        || 3001,
  NODE_ENV:    process.env.NODE_ENV    || 'development',
  JWT_SECRET:  process.env.JWT_SECRET  || 'change-me-in-production',
  DB_NAME:     process.env.DB_NAME     || 'lms_db',
  DB_USER:     process.env.DB_USER     || 'root',
  DB_PASSWORD: process.env.DB_PASSWORD || '',
  DB_HOST:     process.env.DB_HOST     || 'localhost',
  DB_PORT:     process.env.DB_PORT     || 5432,
  DB_DIALECT:  process.env.DB_DIALECT  || 'postgres',
  CORS_ORIGIN: process.env.CORS_ORIGIN || 'http://localhost:5173',
};
