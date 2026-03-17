import Telefone = require("./Telefone");
import Endereco = require("./Endereco");

class Cliente {
    private _nome: string;
    private _cpf: string;
    private _dataNasc: number;
    private _genero: string;
    private _endereco: Endereco;
    private _telefones: Telefone[];
    
    constructor(nome: string, cpf: string, dataNasc: number, genero: string, endereco: Endereco, telefones: Telefone[]) {
        this._nome = nome;
        this._cpf = cpf;
        this._dataNasc = dataNasc;
        this._genero = genero;
        this._endereco = endereco;
        this._telefones = telefones;
    }
}

export = Cliente;