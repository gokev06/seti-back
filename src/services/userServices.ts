import Auth from '../Dto/authDto';
import Register from '../Dto/registerDto';
import { pool } from '../Config/database';
import bcrypt from 'bcrypt';

class UserService {

    // REGISTRO DE USUARIOS
    static async register(user: Register) {

        const {
            nombreCompleto,
            documentoIdentidad,
            email,
            numeroCelular,
            contrasenia,
            rol = 'PASAJERO',
            estado = true
        } = user;

        // Verificar si el correo o documento ya existen
        const existingUser = await pool.query(
            `SELECT id_usuario
             FROM public.usuarios
             WHERE LOWER(correo_electronico) = LOWER($1)
                OR documento_identidad = $2`,
            [email, documentoIdentidad]
        );

        if (existingUser.rows.length > 0) {
            throw new Error('El correo electrónico o documento ya se encuentran registrados');
        }

        // Encriptar contraseña
        const contraseniaHash = await bcrypt.hash(contrasenia, 12);

        // Guardar usuario
        const result = await pool.query(
            `INSERT INTO public.usuarios
            (nombre_completo, documento_identidad, correo_electronico,
             numero_celular, contrasena_hash, rol, estado)
             VALUES ($1, $2, $3, $4, $5, $6, $7)
             RETURNING id_usuario, nombre_completo, documento_identidad,
                       correo_electronico, numero_celular, rol, estado`,
            [nombreCompleto, documentoIdentidad, email, numeroCelular, contraseniaHash, rol, estado]
        );

        return result.rows[0];
    }

    // INICIO DE SESIÓN
    static async login(user: Auth) {

        const result = await pool.query(
            `SELECT id_usuario, correo_electronico, contrasena_hash, rol
             FROM public.usuarios
             WHERE LOWER(correo_electronico) = LOWER($1)
               AND estado = TRUE`,
            [user.email]
        );

        if (result.rows.length === 0) {
            return {
                logged: false
            };
        }

        const usuario = result.rows[0];

        const passwordCorrecta = await bcrypt.compare(
            user.contrasenia,
            usuario.contrasena_hash
        );

        if (!passwordCorrecta) {
            return {
                logged: false
            };
        }

        return {
            logged: true,
            id: usuario.id_usuario,
            rol: usuario.rol,
            status: 'success'
        };
    }
}

export default UserService;