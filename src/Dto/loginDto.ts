
class Login {
    private _email: string;
    private _contrasenia: string;

    constructor(email: string, contrasenia: string) {
        this._email = email;
        this._contrasenia = contrasenia;
    }

    get email(): string {
        return this._email;
    }

    get contrasenia(): string {
        return this._contrasenia;
    }
}

export default Login;
