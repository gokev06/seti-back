import express from 'express';
import auth from './routes/auth';

const app = express();

app.use(express.json());

app.use('/auth', auth);

app.get('/', (req, res) => {
    res.json({
        message: 'Backend con TypeScript funcionando correctamente'
    });
});

export default app;