import express from 'express';
import registerController from '../controllers/register-controllers';

const router = express.Router();

// Ruta para registrar usuarios
router.post('/', registerController);

// Ruta de prueba
router.get('/', (req, res) => {
    res.json({
        message: 'Ruta de registro funcionando correctamente'
    });
});

export default router;
