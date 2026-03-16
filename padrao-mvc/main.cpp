#include <iostream>
#include "controller.cpp"

int main() {
    View v;
    Model m;
    Controller c(v, m);

    c.inputBehavior();

    return 0;
}