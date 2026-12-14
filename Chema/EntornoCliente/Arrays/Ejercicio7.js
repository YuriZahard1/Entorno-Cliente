const pasajeros = [
{ nombre: 'Luis', check: true, vip: false },
{ nombre: 'Marta', check: true, vip: true },
{ nombre: 'Carlos', check: true, vip: false }
];

const comprobarCheck = pasajeros.every(pasajero => pasajero.check == true);
const comprobarVip = pasajeros.some(pasajero => pasajero.vip == true);

console.log(comprobarCheck);
console.log(comprobarVip);

