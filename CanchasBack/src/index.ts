import express, { Application } from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import afiliadosRoutes from './routes/afiliados.routes';
import canchasRoutes from './routes/canchas.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rutas
app.use('/api/afiliados', afiliadosRoutes);
app.use('/api/canchas', canchasRoutes);

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ message: 'API Canchas Backend - Funcionando correctamente' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

export default app;
