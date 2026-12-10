
import express from 'express';
import authController from '../controllers/auth-controllers';

const router = express.Router();

// Ruta para iniciar sesión
router.post('/', authController);

// Ruta de prueba
router.get('/', (req, res) => {
    res.json({
        message: 'Ruta de autenticación funcionando correctamente'
    });
});

export default router;
