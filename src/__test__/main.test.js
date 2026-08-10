const app = require("../main.js");

describe('Health', () => {
    it('test para ver si corre jest', async () => {
        expect(1).toEqual(1);
    });

    it('suma de dos numeros', async () => {
        const suma1 = suma(1, 3);
        expect(suma1).toEqual(4);
    });
});