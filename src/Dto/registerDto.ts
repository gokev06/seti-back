class Register {
    private _nombreCompleto: string;
    private _documentoIdentidad: string;
    private _email: string;
    private _numeroCelular: string;
    private _contrasenia: string;
    private _rol: string;
    private _estado: boolean;

    constructor(
        nombreCompleto: string,
        documentoIdentidad: string,
        email: string,
        numeroCelular: string,
        contrasenia: string,
        rol: string = "PASAJERO",
        estado: boolean = true
    ) {
        this._nombreCompleto = nombreCompleto;
        this._documentoIdentidad = documentoIdentidad;
        this._email = email;
        this._numeroCelular = numeroCelular;
        this._contrasenia = contrasenia;
        this._rol = rol;
        this._estado = estado;
    }

    get nombreCompleto(): string {
        return this._nombreCompleto;
    }

    get documentoIdentidad(): string {
        return this._documentoIdentidad;
    }

    get email(): string {
        return this._email;
    }

    get numeroCelular(): string {
        return this._numeroCelular;
    }

    get contrasenia(): string {
        return this._contrasenia;
    }

    get rol(): string {
        return this._rol;
    }

    get estado(): boolean {
        return this._estado;
    }
}

export default Register;