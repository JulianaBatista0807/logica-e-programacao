const { somardoisnumeros } = require('../src/calculadora')
const { expect } = require('chai');

describe('Testes da Função de Soma', function () {
    it('A função deve ser capaz de somar dois números positivos', function () {
        // Coleta o resultado da função
        const resultadoDAsoma = somardoisnumeros(5, 3);

        // Compara o resultado com o valor que você espera
        expect(resultadoDAsoma).to.equal(8);
    });

    it('A função deve ser capaz de somar um númemro positivo e um negativo', function () {
        // Coleta o resultado da função
        const resultadoDAsoma = somardoisnumeros(50, -15);

        //Compara o resultado com o valor que você espera
        expect(resultadoDAsoma).to.equal(35);       
     })

  
});