const productos = [
{ nombre: 'camiseta', precio: 15 },
{ nombre: 'pantalón', precio: 35 },
{ nombre: 'zapatos', precio: 50 },
{ nombre: 'calcetines', precio: 8 }
];

const prodCaros = productos.filter(producto => { return producto.precio >= 20}).map(producto => producto.nombre.toUpperCase());

document.write(prodCaros);

