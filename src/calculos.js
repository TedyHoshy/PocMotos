calculoRepuestos = (x) => {
    let iterando = 0;

    for (const itera of x) {
        iterando += itera["precio"];
    }

    return iterando;
};

tarifaTotal = (vhm, th, cr) => {
    return (vhm * th) + cr;
};

suma = (a, b) => {
    return a + b;
};

module.exports = {
    calculoRepuestos,
    tarifaTotal,
    suma
};