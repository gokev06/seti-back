
import { Request, Response, NextFunction, RequestHandler } from 'express';
import jwt from 'jsonwebtoken';
import { SECRET_KEY } from '../Helpers/jwtConfig';
import { pool } from '../Config/database';

interface AuthenticatedRequest extends Request {
    user?: {
        id: number | string;
        rol: string;
    };
}

export const verificarToken: RequestHandler = async (
    req: Request,
    res: Response,
    next: NextFunction
) => {
    try {
        const authorization = req.headers.authorization;

        // Primero busca la cookie; si no existe, busca Bearer Token
        const token =
            req.cookies?.seti_token ||
            (authorization?.startsWith('Bearer ')
                ? authorization.substring(7)
                : null);

        if (!token) {
            return res.status(401).json({
                status: 'error',
                message: 'No se encontró una sesión autenticada'
            });
        }

        const decoded = jwt.verify(token, SECRET_KEY) as jwt.JwtPayload;
        const id = decoded.data?.id;

        if (!id) {
            return res.status(401).json({
                status: 'error',
                message: 'Token inválido'
            });
        }

        const resultado = await pool.query(
            `SELECT id_usuario, rol
             FROM public.usuarios
             WHERE id_usuario = $1 AND estado = TRUE`,
            [id]
        );

        if (resultado.rows.length === 0) {
            return res.status(401).json({
                status: 'error',
                message: 'Usuario inexistente o deshabilitado'
            });
        }

        (req as AuthenticatedRequest).user = {
            id: resultado.rows[0].id_usuario,
            rol: resultado.rows[0].rol
        };

        next();

    } catch (error) {
        return res.status(401).json({
            status: 'error',
            message: 'Sesión inválida o expirada'
        });
    }
};

export const permitirRoles = (...rolesPermitidos: string[]): RequestHandler => {
    return (req: Request, res: Response, next: NextFunction) => {
        const usuario = (req as AuthenticatedRequest).user;

        if (!usuario || !rolesPermitidos.includes(usuario.rol)) {
            return res.status(403).json({
                status: 'error',
                message: 'No tienes permisos para realizar esta acción'
            });
        }

        next();
    };
};
