const comentarios = [
{ id: 101, texto: 'Me encanta este post' },
{ id: 102, texto: 'Le daría una bofetada al autor' },
{ id: 103, texto: 'Buen contenido, gracias' }
];

const palabraProhibida = comentarios.find(comentario => comentario.texto.includes('bofetada'));
const indice = comentarios.findIndex(comentario => comentario.texto.includes('bofetada'));

document.write(palabraProhibida.texto);
document.write(indice);