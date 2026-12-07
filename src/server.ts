
import dotenv from 'dotenv';
import app from './app';
import { pool } from './Config/database';

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

const startServer = async () => {
    try {
        await pool.query('SELECT NOW()');

        console.log('Conexion exitosa con PostgreSQL');
        console.log('Base de datos:', process.env.DB_NAME);

        app.listen(PORT, () => {
            console.log(`Servidor ejecutandose en el puerto ${PORT}`);
        });

    } catch (error) {
        console.error('Error al conectar con PostgreSQL:', error);
        process.exit(1);
    }
};

startServer();
