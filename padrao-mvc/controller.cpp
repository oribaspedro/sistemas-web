#include <iostream>
#include "view.cpp"
#include "model.cpp"

class Controller {
    public:
        View v;
        Model m;

        Controller(View v1, Model m1) {
            v = v1;
            m = m1;
        }

        int inputBehavior() {
            v.input();
            if(v.getOp() == 1) {
                v.setResultado(m.fat(v.getNum()));
            } else if(v.getOp() == 2) {
                v.setResultado(m.fib(v.getNum()));
            }
            v.mostrarResultado();
        }
};