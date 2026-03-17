import Telefone = require("./Telefone");
import Endereco = require("./Endereco");
import Cliente = require("./Cliente");
import Produto = require("./Produto");
import Venda = require("./Venda");


let endereco: Endereco = new Endereco("rua dos bobos", 0, "Guarapuava", "Parana");
let telefones: Telefone[] = [
    new Telefone("42", 40028922, "fixo casa"),
    new Telefone("42", 12345678, "celular"),
    new Telefone("42", 99998888, "fixo trabalho")
];
let cliente: Cliente = new Cliente("Jorge Onibus", "01234567890", 12101990, "masculino", endereco, telefones);
let produtos: Produto[] = [
    new Produto(1, "rondup para matar mato", 1000),
    new Produto(2, "skittles de frutas", 5),
    new Produto(3, "redbull, te da asas", 8),
];
let venda: Venda = new Venda(200, 10032026, cliente, produtos);

console.log(venda.calcularTotal());