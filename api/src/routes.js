
import { Router } from 'express';
import { pool } from './db.js';

const router = Router();

// Middleware para proteger una ruta con API_KEY
function requireApiKey(req, res, next) {
  const clientKey = req.header('x-api-key');
  if (!clientKey || clientKey !== process.env.API_KEY) {
    return res.status(401).json({ error: 'API_KEY inválida o ausente' });
  }
  next();
}

// Inicializar tabla simple
router.get('/init', async (_req, res) => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS libros (
        id SERIAL PRIMARY KEY,
        titulo TEXT NOT NULL,
        autor TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS prestamos (
        id SERIAL PRIMARY KEY,
        libro_id INTEGER REFERENCES libros(id),
        usuario TEXT NOT NULL,
        fecha TIMESTAMP DEFAULT NOW()
      );
    `);

    // Datos seed
    await pool.query(`
      INSERT INTO libros (titulo, autor)
      VALUES ('Clean Code', 'Robert C. Martin'),
             ('El Quijote', 'Miguel de Cervantes')
      ON CONFLICT DO NOTHING;
    `);

    res.json({ ok: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Error inicializando BD' });
  }
});

// Listar libros
router.get('/libros', async (_req, res) => {
  try {
    const { rows } = await pool.query('SELECT id, titulo, autor FROM libros');
    res.json(rows);
  } catch (e) {
    res.status(500).json({ error: 'Error consultando libros' });
  }
});

// Registrar préstamo
router.post('/prestamos', async (req, res) => {
  try {
    const { libro_id, usuario } = req.body;
    if (!libro_id || !usuario) {
      return res.status(400).json({ error: 'libro_id y usuario son requeridos' });
    }
    const { rows } = await pool.query(
      'INSERT INTO prestamos (libro_id, usuario) VALUES ($1, $2) RETURNING *',
      [libro_id, usuario]
    );
    res.json(rows[0]);
  } catch (e) {
    res.status(500).json({ error: 'Error registrando préstamo' });
  }
});

// Ruta protegida con API_KEY
router.get('/protegida', requireApiKey, (_req, res) => {
  res.json({ message: 'Acceso autorizado con API_KEY' });
});

export default router;
