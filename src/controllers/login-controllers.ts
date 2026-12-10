
import { Request, Response } from 'express';
import Auth from '../Dto/authDto';
import UserService from '../services/userServices';
import generateToken from '../Helpers/generateToken';

const loginController = async (req: Request, res: Response) => {
    try {
        const { email, contrasenia } = req.body;

        if (!email || !contrasenia) {
            return res.status(400).json({
                status: 'error',
                message: 'Correo y contraseña son obligatorios'
            });
        }

        const login = await UserService.login(
            new Auth(email, contrasenia)
        );

        if (!login.logged || !login.id || !login.rol) {
            return res.status(401).json({
                status: 'error',
                message: 'Correo o contraseña incorrectos'
            });
        }

        const token = generateToken({
            id: login.id,
            rol: login.rol
        });

        res.cookie('seti_token', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            maxAge: 2 * 60 * 60 * 1000,
            path: '/'
        });

        return res.status(200).json({
            status: 'success',
            message: 'Inicio de sesión exitoso',
            rol: login.rol
        });

    } catch (error) {
        console.error('Error en login:', error);

        return res.status(500).json({
            status: 'error',
            message: 'Error interno del servidor'
        });
    }
};

export default loginController;
