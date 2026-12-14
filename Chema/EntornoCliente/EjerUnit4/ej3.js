// Ejercicio de herencia: Mascota, Gato y Perro.
class Mascota {
    #especie;
    #numPatas;
    #tieneCola;
    #sonido;
    #vecesComidas;
    #gramosComidos;

    constructor(especie, numPatas, tieneCola, sonido) {
        this.#especie = especie;
        this.#numPatas = numPatas;
        this.#tieneCola = tieneCola;
        this.#sonido = sonido;
        this.#vecesComidas = 0;
        this.#gramosComidos = 0;
    }

    // Desde fuera, gato.especie usa el getter y gato.especie = "..." usa el setter.
    get especie() { return this.#especie; }
    set especie(especie) { this.#especie = especie; }

    get numPatas() { return this.#numPatas; }
    set numPatas(numPatas) { this.#numPatas = numPatas; }

    get tieneCola() { return this.#tieneCola; }
    set tieneCola(tieneCola) { this.#tieneCola = tieneCola; }

    get sonido() { return this.#sonido; }
    set sonido(sonido) { this.#sonido = sonido; }

    get vecesComidas() { return this.#vecesComidas; }

    // Se acumulan los gramos y se convierten a kilos al consultar el total.
    get kilosComidos() { return this.#gramosComidos / 1000; }

    comer(gramos) {
        if (!Number.isFinite(gramos) || gramos <= 0) {
            throw new RangeError("La cantidad de comida debe ser un número positivo en gramos.");
        }

        // Cada llamada cuenta como una comida y suma la cantidad recibida.
        this.#vecesComidas++;
        this.#gramosComidos += gramos;
    }

    // Llama a este método al empezar a registrar las comidas de otro día.
    reiniciarComidasDelDia() {
        this.#vecesComidas = 0;
        this.#gramosComidos = 0;
    }

    hacerSonido() {
        return this.#sonido;
    }
}

class Gato extends Mascota {
    constructor(especie, numPatas, tieneCola, sonido) {
        // super pasa los datos recibidos al constructor de Mascota.
        super(especie, numPatas, tieneCola, sonido);
    }
}

class Perro extends Mascota {
    constructor(especie, numPatas, tieneCola, sonido) {
        super(especie, numPatas, tieneCola, sonido);
    }
}

const gato = new Gato("Felina", 4, true, "miau");
const perro = new Perro("Canina", 4, true, "guau");

console.log("Gato:", gato.especie, gato.numPatas, "patas, cola:", gato.tieneCola, "sonido:", gato.hacerSonido());
console.log("Perro:", perro.especie, perro.numPatas, "patas, cola:", perro.tieneCola, "sonido:", perro.hacerSonido());

gato.comer(80);
gato.comer(120);
perro.comer(250);
perro.comer(300);

console.log("Gato:", gato.vecesComidas, "comidas,", gato.kilosComidos, "kg");
console.log("Perro:", perro.vecesComidas, "comidas,", perro.kilosComidos, "kg");
