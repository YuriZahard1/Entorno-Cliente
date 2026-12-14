const biblioteca = [
{ titulo: 'Don Quijote', tags: ['clásico', 'novela', 'españa'] },
{ titulo: 'Algoritmos del Futuro', tags: ['programación', 'AI', 'computación'] },
{ titulo: 'Aprende JS', tags: ['web', 'javascript', 'programación'] }
];

const libroEncontrado = biblioteca.find(libro => 
    libro.tags.some(tag => tag.includes('IA') || tag.includes('AI'))
);

console.log(libroEncontrado?.titulo);