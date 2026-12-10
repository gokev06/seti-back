
import express from 'express';
import cookieParser from 'cookie-parser';
import cors from 'cors';

import auth from './routes/auth';
import login from './routes/login';
import register from './routes/register';
import rutas from './routes/rutas';

const app = express();

app.use(cors({
    origin: 'http://localhost:5173',
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());

// Rutas de autenticación
app.use('/auth', auth);
app.use('/login', login);
app.use('/register', register);
app.use('/rutas', rutas);

// Ruta principal
app.get('/', (req, res) => {
    res.json({
        message: 'Backend SETI funcionando correctamente'
    });
});

export default app;
