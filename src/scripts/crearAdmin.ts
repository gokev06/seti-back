
import bcrypt from 'bcrypt';
import { pool } from '../Config/database';

const crearAdministrador = async () => {
    try {
        // Datos de la única cuenta administradora
        const nombre = 'Administrador SETI';
        const documento = 'ADMIN001';
        const correo = 'admin@seti.com';
        const celular = '3000000000';
        const contrasena = 'AdminSETI2026*';

        // Verificar que no exista otro administrador
        const existeAdmin = await pool.query(
            `SELECT id_usuario
             FROM public.usuarios
             WHERE rol = 'ADMIN'
             LIMIT 1`
        );

        if (existeAdmin.rows.length > 0) {
            console.log('ERROR: Ya existe un administrador.');
            console.log('No se puede crear otro administrador.');
            return;
        }

        // Verificar que el correo y documento estén disponibles
        const existeUsuario = await pool.query(
            `SELECT id_usuario
             FROM public.usuarios
             WHERE LOWER(correo_electronico) = LOWER($1)
                OR documento_identidad = $2`,
            [correo, documento]
        );

        if (existeUsuario.rows.length > 0) {
            console.log('ERROR: El correo o documento ya está registrado.');
            return;
        }

        // Encriptar contraseña con bcrypt
        const contrasenaHash = await bcrypt.hash(contrasena, 12);

        // Insertar el único administrador
        const resultado = await pool.query(
            `INSERT INTO public.usuarios (
                nombre_completo,
                documento_identidad,
                correo_electronico,
                numero_celular,
                contrasena_hash,
                rol,
                estado
            )
            VALUES ($1, $2, $3, $4, $5, 'ADMIN', TRUE)
            RETURNING id_usuario, nombre_completo,
                      correo_electronico, rol`,
            [nombre, documento, correo, celular, contrasenaHash]
        );

        console.log('ADMINISTRADOR CREADO CORRECTAMENTE');
        console.log(resultado.rows[0]);
        console.log('Correo:', correo);
        console.log('Contraseña inicial:', contrasena);

    } catch (error) {
        console.error('Error al crear administrador:', error);
    } finally {
        await pool.end();
    }
};

crearAdministrador();
