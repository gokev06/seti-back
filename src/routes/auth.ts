import express from "express";
import authController from '../controllers/auth-controllers';
import registerController from '../controllers/register-controllers';

const router = express.Router();

// Ruta para iniciar sesión
router.post('/', authController);

// Ruta para registrar usuarios
router.post('/register', registerController);

// Ruta de prueba
router.get('/', (req, res) => {
    res.json({
        message: 'Ruta auth con TypeScript funcionando correctamente'
    });
});

export default router;
