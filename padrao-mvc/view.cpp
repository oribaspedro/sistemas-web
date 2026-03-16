#include <iostream>

class View {
    public:
        int n, operacao, resultado;

        void input() {
            std::cout << "digite a operacao que voce quer realizar:\n";
            std::cout << "1: fatorial\n";
            std::cout << "2: fibonacci\n";
            std::cin >> operacao;
            std::cout << "digite o numero que voce deseja calcular:\n";
            std::cin >> n;
        }

        void mostrarResultado() {
            std::cout << "resultado da operacao:\n" << resultado << '\n';
        }

        int getNum() {
            return n;
        }

        int getOp() {
            return operacao;
        }

        void setResultado(int r) {
            resultado = r;
        }
};