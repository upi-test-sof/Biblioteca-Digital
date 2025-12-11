
import express from 'express';
import cors from 'cors';
import routes from './routes.js';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (_req, res) => res.send('API Prestamos Libros'));
app.use('/api', routes);

const PORT = process.env.API_PORT || 3000;
app.listen(PORT, () => {
  console.log(`API escuchando en puerto ${PORT}`);
});
