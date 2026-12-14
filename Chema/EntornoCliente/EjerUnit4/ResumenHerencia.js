// ============================================================================
// CHULETA DE EXAMEN UD04 - JAVASCRIPT (CLASES, HERENCIA, OBJETOS Y JSON)
// ============================================================================

// ----------------------------------------------------------------------------
// 1. CLASE BASE CON PRIVADOS (#), GETTERS/SETTERS, STATIC, toString y valueOf
// ----------------------------------------------------------------------------
class Animal {
    // Campos privados (#): SOLO se pueden leer/modificar dentro de esta clase
    #nombre;
    #especie;
    #numPatas;

    // Propiedad estática: pertenece a la clase, NO a los objetos (Animal.reino)
    static reino = "Animalia";

    constructor(nombre, especie, numPatas) {
        this.#nombre = nombre;
        this.#especie = especie;
        this.#numPatas = numPatas;
    }

    // Getters y Setters (se usan SIN paréntesis: animal.nombre = "Rex")
    get nombre() { return this.#nombre; }
    set nombre(nuevoNombre) { this.#nombre = nuevoNombre; }

    get especie() { return this.#especie; }
    set especie(nuevaEspecie) { this.#especie = nuevaEspecie; }

    get numPatas() { return this.#numPatas; }
    set numPatas(patas) { this.#numPatas = patas; }

    // Método normal (internamente se guarda en Animal.prototype)
    describir() {
        return this.#nombre + " (" + this.#especie + ")";
    }

    // Método estático: se llama con Animal.info(), sin 'new' y sin usar 'this'
    static info() {
        return "Reino: " + Animal.reino;
    }

    // Sobrescribir métodos nativos de Object:
    toString() {
        // Se ejecuta automático al concatenar con texto o usar .sort()
        return this.#nombre + " - " + this.#especie;
    }

    valueOf() {
        // Se ejecuta automático al comparar objetos con > o <
        return this.#numPatas;
    }
}


// ----------------------------------------------------------------------------
// 2. HERENCIA TRADICIONAL (extends y super) + SOBRESCRITURA (Override)
// ----------------------------------------------------------------------------
class Vaca extends Animal {
    #cantidadLeche;

    constructor(nombre, especie, numPatas, cantidadLeche) {
        // OBLIGATORIO llamar a super() antes de usar 'this' en el hijo
        super(nombre, especie, numPatas);
        this.#cantidadLeche = cantidadLeche;
    }

    get cantidadLeche() { return this.#cantidadLeche; }
    set cantidadLeche(litros) { this.#cantidadLeche = litros; }

    actualizarLeche(litros) {
        this.#cantidadLeche += litros;
    }

    // Sobrescritura (Override): redefinimos describir() del padre
    describir() {
        // Usamos super.describir() para aprovechar lo del padre
        return super.describir() + " | Leche: " + this.#cantidadLeche + "L";
    }
}

// Herencia multinivel (en cadena): Ternero -> Vaca -> Animal
class Ternero extends Vaca {
    #meses;

    constructor(nombre, especie, numPatas, cantidadLeche, meses) {
        super(nombre, especie, numPatas, cantidadLeche); // Sube a Vaca -> Animal
        this.#meses = meses;
    }

    get meses() { return this.#meses; }

    // OJO EXAMEN: Dentro de una subclase NO puedes hacer this.#nombre (SyntaxError)
    // Tienes que usar el getter público heredado: this.nombre
    infoTernero() {
        return this.nombre + " tiene " + this.#meses + " meses.";
    }
}


// ----------------------------------------------------------------------------
// 3. COMPOSICIÓN (UN OBJETO CONTIENE OTROS OBJETOS, COMO TU EJERCICIO FACTURA)
// ----------------------------------------------------------------------------
class Articulo {
    #nombre;
    #precio;

    constructor(nombre, precio) {
        this.#nombre = nombre;
        this.#precio = precio;
    }

    get nombre() { return this.#nombre; }
    get precio() { return this.#precio; }
}

class Factura {
    #cliente;   // String o un objeto Cliente
    #articulos; // Array de objetos Articulo

    constructor(cliente, articulos) {
        this.#cliente = cliente;
        this.#articulos = articulos;
    }

    calcularTotal() {
        let total = 0;
        for (let art of this.#articulos) {
            total += art.precio; // Accedemos al getter del objeto Articulo
        }
        return total;
    }
}


// ----------------------------------------------------------------------------
// 4. HERENCIA MÚLTIPLE CON MIXINS (Si piden heredar de varias cosas a la vez)
// ----------------------------------------------------------------------------
// Un mixin es una función que recibe una clase y devuelve otra clase extendida
const Volador = (ClaseBase) => class extends ClaseBase {
    volar() {
        return this.nombre + " está volando.";
    }
};

const Nadador = (ClaseBase) => class extends ClaseBase {
    nadar() {
        return this.nombre + " está nadando.";
    }
};

// Pato hereda de Animal + habilidades de Volador y Nadador
class Pato extends Volador(Nadador(Animal)) {
    constructor(nombre) {
        super(nombre, "Ave", 2);
    }
}


// ----------------------------------------------------------------------------
// 5. OBJETOS LITERALES, COPIAS, THIS, CALL/APPLY Y JSON (SÚPER RÁPIDO)
// ----------------------------------------------------------------------------
const persona = {
    nombre: "Carlos",
    edad: 19,
    direccion: { ciudad: "Valencia" },
    // Método normal (NO usar arrow function aquí porque pierde 'this')
    saludar() {
        return "Hola, soy " + this.nombre;
    }
};

// Acceso, borrado y encadenamiento opcional (?.)
persona["edad"];              // 19 (notación corchetes)
delete persona.edad;          // Borra propiedad
persona.notas?.examen;        // undefined (no da error si 'notas' no existe)

// Desestructuración y operador propagación (...)
const { nombre } = persona;   // Extrae propiedad a variable
const copia1 = { ...persona }; // Copia superficial (objetos anidados siguen por referencia)
const copia2 = structuredClone(persona); // Copia profunda 100% independiente

// Recorrer objetos / convertir a Array
Object.keys(persona);         // Array con las claves
Object.values(persona);       // Array con los valores
Object.entries(persona);      // Array con [clave, valor]

// call() y apply() -> Ejecutan una función cambiando quién es 'this'
const otro = { nombre: "Ana" };
persona.saludar.call(otro);   // "Hola, soy Ana" (argumentos sueltos: fn.call(obj, a, b))
persona.saludar.apply(otro);  // "Hola, soy Ana" (argumentos en array: fn.apply(obj, [a, b]))

// JSON (Texto para enviar/recibir datos; claves siempre con comillas dobles "")
const jsonTexto = JSON.stringify(persona); // Objeto JS -> String JSON
const jsonObj = JSON.parse(jsonTexto);     // String JSON -> Objeto JS

// Módulos ES6 (en HTML: <script type="module" src="app.js"></script>)
// Exportar: export class Animal {}  |  export default Factura;
// Importar: import Factura, { Animal } from './archivo.js';
