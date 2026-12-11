
import express from 'express';

import {
    obtenerRutas,
    agregarRuta,
    eliminarRuta,
    obtenerFlotaEnMovimiento
} from '../controllers/rutas-controllers';

import {
    verificarToken,
    permitirRoles
} from '../middlewares/authMiddleware';

const router = express.Router();

// ADMIN y USUARIO pueden consultar las rutas
router.get(
    '/',
    verificarToken,
    obtenerRutas
);

// Solamente ADMIN puede registrar rutas
router.post(
    '/',
    verificarToken,
    permitirRoles('ADMIN'),
    agregarRuta
);

// Solamente ADMIN puede eliminar rutas
router.delete(
    '/:id',
    verificarToken,
    permitirRoles('ADMIN'),
    eliminarRuta
);

router.get('/rutas/flota-activa', obtenerFlotaEnMovimiento);

export default router;
