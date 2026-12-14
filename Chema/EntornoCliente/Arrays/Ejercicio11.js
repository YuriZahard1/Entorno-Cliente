let numPag = parseInt(prompt("Introduzca el numero de paginas: "))


const paginas = Array.from(new Array(numPag), (elemento, indice) => indice + 1);

console.log(paginas);