import express from 'express';
import {
    agregarRuta,
    eliminarRuta
} from '../controllers/rutas-controllers';

import {
    verificarToken,
    permitirRoles
} from '../middlewares/authMiddleware';

const router = express.Router();

// Crear rutas: únicamente ADMIN
router.post(
    '/',
    verificarToken,
    permitirRoles('ADMIN'),
    agregarRuta
);

// Eliminar rutas: únicamente ADMIN
router.delete(
    '/:id',
    verificarToken,
    permitirRoles('ADMIN'),
    eliminarRuta
);

export default router;