const dineroUSD = [10, 20, 50, 75, 100, 135, 165];

const convertirEnEuros = dineroUSD.map(dinero => (dinero * 0.92).toFixed(2) + "€");

console.log(convertirEnEuros);