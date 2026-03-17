class Endereco {
    private _rua: string;
    private _numero: number;
    private _cidade: string;
    private _estado: string;

    constructor(rua: string, numero: number, cidade: string, estado: string) {
        this._rua = rua;
        this._numero = numero;
        this._cidade = cidade;
        this._estado = estado;
    }
}

export = Endereco;