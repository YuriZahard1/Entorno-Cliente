const dominiosBloqueados = ['trashmail.com', 'tempmail.org', 'dispostable.com'];
const emailUsuario = 'usuario123@tempmail.org';

const comprobarCorreo = dominiosBloqueados.some(dominioBloqueado => emailUsuario.includes("@" + dominioBloqueado));

console.log(comprobarCorreo);