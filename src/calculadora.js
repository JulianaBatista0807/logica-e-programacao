
function somardoisnumeros(valor1, valor2) {
    const resultado = valor1 + valor2;
    return resultado;
}

function calcularmediadedoisnumeros(valor1, valor2) {
    const resultadosomadedoisvalores = somardoisnumeros(valor1, valor2);
    const resultadodamediadedoisvalores = resultadosomadedoisvalores / 2;
    return resultadodamediadedoisvalores;
}

module.exports = {
    somardoisnumeros
}