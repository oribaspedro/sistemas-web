import Cliente = require("./Cliente");
import Produto = require("./Produto");

class Venda {
    private _codigo: number;
    private _data: number;
    private _cliente: Cliente;
    private _produtos: Produto[];

    constructor(codigo: number, data: number, cliente: Cliente, produtos: Produto[]) {
        this._codigo = codigo;
        this._data = data;
        this._cliente = cliente;
        this._produtos = produtos;
    }

    calcularTotal(): number {
        let total: number = 0;
        this._produtos.forEach(element => {
            total += element.valor;
        });
        return total;
    }
}

export = Venda;