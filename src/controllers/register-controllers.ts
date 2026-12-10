import { Request, Response } from 'express';
import Register from '../Dto/registerDto';
import UserService from '../services/userServices';

const register = async (req: Request, res: Response) => {
    try {
        const {
            nombreCompleto,
            documentoIdentidad,
            email,
            numeroCelular,
            contrasenia
        } = req.body;

        // Validar campos obligatorios
        if (
            !nombreCompleto ||
            !documentoIdentidad ||
            !email ||
            !numeroCelular ||
            !contrasenia
        ) {
            return res.status(400).json({
                status: 'error',
                message: 'Todos los campos son obligatorios'
            });
        }

        // Validar formato básico del correo
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            return res.status(400).json({
                status: 'error',
                message: 'El correo electrónico no es válido'
            });
        }

        // Crear objeto de registro (rol y estado toman sus valores por defecto: 'pasajero' y true)
        const newUser = new Register(
            nombreCompleto,
            documentoIdentidad,
            email,
            numeroCelular,
            contrasenia
        );

        // Registrar usuario en PostgreSQL (id_usuario lo genera la BD)
        const user = await UserService.register(newUser);

        return res.status(201).json({
            status: 'success',
            message: 'Usuario registrado correctamente',
            user
        });

    } catch (error: any) {
        console.error('Error en el registro:', error);

        if (error.code === '23505') {
            return res.status(409).json({
                status: 'error',
                message: 'El correo o documento ya se encuentran registrados'
            });
        }

        if (error.message?.includes('ya se encuentran registrados')) {
            return res.status(409).json({
                status: 'error',
                message: error.message
            });
        }

        return res.status(500).json({
            status: 'error',
            message: 'Error interno al registrar el usuario'
        });
    }
};

export default register;