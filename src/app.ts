
import express from 'express';
import cors from 'cors';
import auth from './routes/auth';

const app = express();

// Configuración de CORS
app.use(cors({
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH'],
    credentials: true
}));

// Middleware para recibir JSON
app.use(express.json());

// Rutas de autenticación
app.use('/auth', auth);

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: 'Backend con TypeScript funcionando correctamente'
    });
});

export default app;
