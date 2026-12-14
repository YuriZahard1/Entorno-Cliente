class Animal {
    #nombre;
    #especie;
    #numPatas;
    #tieneCola;

    constructor(nombre, especie, numPatas, tieneCola) {
        this.#nombre = nombre;
        this.#especie = especie;
        this.#numPatas = numPatas; // Faltaba el #
        this.#tieneCola = tieneCola;
    }

    // Getters y setters en camelCase (minúscula inicial) por convención en JS
    get nombre() { return this.#nombre; }
    set nombre(nombre) { this.#nombre = nombre; }

    get especie() { return this.#especie; }
    set especie(especie) { this.#especie = especie; }

    get numPatas() { return this.#numPatas; }
    set numPatas(numPatas) { this.#numPatas = numPatas; }

    get tieneCola() { return this.#tieneCola; }
    set tieneCola(tieneCola) { this.#tieneCola = tieneCola; }
}

class Vaca extends Animal {
    #cantidadLeche;

    constructor(nombre, especie, numPatas, tieneCola, cantidadLeche) {
        super(nombre, especie, numPatas, tieneCola);
        this.#cantidadLeche = cantidadLeche;
    }
    
    get cantidadLeche() { return this.#cantidadLeche; }
    set cantidadLeche(cantidadLeche) { this.#cantidadLeche = cantidadLeche; }

    actualizarCantidadLeche(litrosLeche) {
        this.#cantidadLeche += litrosLeche;
    }
}

class Tigre extends Animal {
    #numVictimas;

    constructor(nombre, especie, numPatas, tieneCola, numVictimas) {
        super(nombre, especie, numPatas, tieneCola);
        this.#numVictimas = numVictimas;
    }

    get numVictimas() { return this.#numVictimas; }
    set numVictimas(numVictimas) { this.#numVictimas = numVictimas; }

    // Si no se pasa argumento, suma 1 por defecto
    cazar(victimas = 1) {
        this.#numVictimas += victimas;
    }
}

const vaca1 = new Vaca("Lola", "Bovina", 4, true, 0);
vaca1.actualizarCantidadLeche(5);
vaca1.actualizarCantidadLeche(3);

console.log("Vaca:", vaca1.nombre); // Lola
console.log("Litros de leche:", vaca1.cantidadLeche); // 8

const tigre1 = new Tigre("Rajah", "Tigre", 4, true, 0);
tigre1.cazar();
tigre1.cazar();

console.log("Tigre:", tigre1.nombre); // Rajah
console.log("Víctimas cazadas:", tigre1.numVictimas); // 2