class Libro {
  #titulo;
  #autor;
  #precio;

  constructor(titulo, autor, precio) {
    this.#titulo = titulo;
    this.#autor = autor;
    this.#precio = precio; // Faltaba el #
  }

  obtenerDetalles() {
    console.log(this.#titulo + " (" + this.#autor + ") " + this.#precio);
  }

  // Getters y setters en camelCase (minúscula inicial) por convención en JS
  get titulo() {
    return this.#titulo;
  }
  set titulo(titulo) {
    this.#titulo = titulo;
  }

  get autor() {
    return this.#autor;
  }
  set autor(autor) {
    this.#autor = autor;
  }

  get precio() {
    return this.#precio;
  }
  set precio(precio) {
    this.#precio = precio;
  }
}

class LibroDigital extends Libro {
  #formato;

  constructor(titulo, autor, precio, formato) {
    super(titulo, autor, precio);
    this.#formato = formato;
  }

  get formato() {
    return this.#formato;
  }
  set formato(formato) {
    this.#formato = formato;
  }

  obtenerDetalles() {
    console.log(
      this.titulo +
        " (" +
        this.autor +
        ") " +
        this.precio +
        " " +
        this.#formato,
    );
  }
}

const LibroDigital1 = new LibroDigital("El Quijote", "Cervantes", 4, "PDF");
LibroDigital1.obtenerDetalles();
