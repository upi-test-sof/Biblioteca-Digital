
import pkg from 'pg';
const { Pool } = pkg;

const {
  DB_HOST, DB_PORT, DB_NAME, DB_USER, DB_PASSWORD
} = process.env;

export const pool = new Pool({
  host: DB_HOST,
  port: Number(DB_PORT || 5432),
  database: DB_NAME,
  user: DB_USER,
  password: DB_PASSWORD
});
