const carrito = [
{ articulo: 'Libro', precio: 15, cantidad: 2 },
{ articulo: 'Bolígrafo', precio: 2, cantidad: 5 },
{ articulo: 'Mochila', precio: 45, cantidad: 1 }
];

const precioTotal = carrito.reduce((acumulador, producto) => acumulador += producto.precio * producto.cantidad, 0);

console.log(precioTotal);

