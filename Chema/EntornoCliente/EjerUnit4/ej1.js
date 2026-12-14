
class Empresa {
    #nombreEmpresa;
    #direccion;
    #telefono;
    #NIF;

    constructor(nombreEmpresa, direccion, telefono, NIF) {
        this.#nombreEmpresa = nombreEmpresa;
        this.#direccion = direccion;
        this.#telefono = telefono;
        this.#NIF = NIF;
    }

    get nombreEmpresa() {
        return this.#nombreEmpresa;
    }

    get direccion() {
        return this.#direccion;
    }

    get telefono() {
        return this.#telefono;
    }

    get NIF() {
        return this.#NIF;
    }
}

class Cliente {
    #nombreCliente;
    #direccion;
    #telefono;
    #NIF;

    constructor(nombreCliente, direccion, telefono, NIF) {
        this.#nombreCliente = nombreCliente;
        this.#direccion = direccion;
        this.#telefono = telefono;
        this.#NIF = NIF;
    }

    get nombreCliente() {
        return this.#nombreCliente;
    }

    get direccion() {
        return this.#direccion;
    }

    get telefono() {
        return this.#telefono;
    }

    get NIF() {
        return this.#NIF;
    }
}

class Articulo {
    #nombre;
    #precio;

    constructor(nombre, precio) {
        this.#nombre = nombre;
        this.#precio = precio;
    }

    get nombre() {
        return this.#nombre;
    }

    get precio() {
        return this.#precio;
    }
}

class Elemento {
    #cantidad;
    #articulo;

    constructor(cantidad, articulo) {
        this.#cantidad = cantidad;
        this.#articulo = articulo;
    }

    get cantidad() {
        return this.#cantidad;
    }

    get articulo() {
        return this.#articulo;
    }

    calcularSubtotal() {
        return this.#cantidad * this.#articulo.precio;
    }
}

class Factura {
    #empresa;
    #cliente;
    #elementos;
    #iva;
    #formaPago;
    #total;

    constructor(empresa, cliente, elementos, iva, formaPago) {
        this.#empresa = empresa;
        this.#cliente = cliente;
        this.#elementos = elementos;
        this.#iva = iva;
        this.#formaPago = formaPago;
        this.#total = 0;
    }

    calcularTotal() {
        let subtotal = 0;

        for (let elemento of this.#elementos) {
            subtotal += elemento.calcularSubtotal();
        }

        this.#total = subtotal + (subtotal * this.#iva / 100);

        return this.#total;
    }

    mostrarTotal() {
        console.log("Total de la factura: " +
            this.#total.toFixed(2) + " euros");
    }
}

// CREACIÓN DE OBJETOS

let empresa = new Empresa(
    "Mi Empresa",
    "Calle Mayor 10",
    "600123456",
    "B12345678"
);

let cliente = new Cliente(
    "Juan García",
    "Calle Sol 5",
    "611222333",
    "12345678A"
);

let articulo1 = new Articulo("Teclado", 25);
let articulo2 = new Articulo("Ratón", 15);

let elemento1 = new Elemento(2, articulo1);
let elemento2 = new Elemento(1, articulo2);

let elementos = [elemento1, elemento2];

let factura = new Factura(
    empresa,
    cliente,
    elementos,
    21,
    "Tarjeta"
);

factura.calcularTotal();
factura.mostrarTotal();
