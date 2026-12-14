const transacciones = [
{ id: 1, categoria: 'Electrónica', monto: 300, estado: 'completado' },
{ id: 2, categoria: 'Ropa', monto: 50, estado: 'completado' },
{ id: 3, categoria: 'Electrónica', monto: 120, estado: 'fallido' },
{ id: 4, categoria: 'Electrónica', monto: 150, estado: 'completado' }
];
const ingresos = transacciones.filter(transaccion => transaccion.categoria == 'Electrónica' && transaccion.estado == 'completado').reduce((acumulador, transaccion) => acumulador += transaccion.monto, 0);

console.log(ingresos);
