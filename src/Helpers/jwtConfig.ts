
import { randomBytes } from 'crypto';

// Clave generada automáticamente al iniciar el servidor.
// Se comparte entre la generación y la verificación de tokens.
export const SECRET_KEY = randomBytes(64).toString('hex');
