const votos = ['JS', 'Python', 'JS', 'JS', 'Rust', 'Python'];

const totalVotosJS = votos.filter(voto => voto == 'JS').reduce((total, voto) =>total + 1, 0)

const totalVotosP = votos.filter(voto => voto == 'Python').reduce((total, voto) => total + 1, 0)

const totalVotosR = votos.filter(voto => voto == 'Rust').reduce((total, voto) => total + 1, 0)

const conteoVotos = votos.reduce((acumulador, lenguaje) => ({
    ...acumulador, [lenguaje]: (acumulador[lenguaje] || 0) + 1
}), {});

document.write(totalVotosJS +" "+ totalVotosP +" "+ totalVotosR);