const inventario = [
{ nombre: 'Teclado Mecánico', precio: 120, stock: true },
{ nombre: 'Monitor 4K', precio: 600, stock: true },
{ nombre: 'Ratón Gaming', precio: 45, stock: false },
{ nombre: 'Auriculares Hifi', precio: 250, stock: true }
];

const stockYbaratos = inventario.filter(objeto => objeto.precio < 500 && objeto.stock == true)
.map(objeto => objeto.nombre);

document.write(stockYbaratos);