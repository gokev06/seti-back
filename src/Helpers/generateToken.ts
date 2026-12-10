
import jwt from 'jsonwebtoken';
import { SECRET_KEY } from './jwtConfig';

export interface TokenPayload {
    id: number | string;
    rol: string;
}

const generateToken = (properties: TokenPayload): string => {
    return jwt.sign(
        { data: properties },
        SECRET_KEY,
        { expiresIn: '2h' }
    );
};

export default generateToken;
