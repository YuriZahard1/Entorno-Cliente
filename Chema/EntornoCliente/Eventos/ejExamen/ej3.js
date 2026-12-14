window.onload = () => {

    document.getElementById("btn-anadir").addEventListener("click", () => {
        let nombre = document.getElementById("input-nombre").value;
        let telefono = document.getElementById("input-telefono").value;
        let lista = document.getElementById("lista-contactos");
        let seleccionado = null;

        let nuevoLi = document.createElement("li");
        nuevoLi.innerHTML = "<input type='radio' name='contacto'> Nombre: " + nombre + " Telefono: " + telefono;

        document.querySelectorAll("li").forEach(element => {
            let radio = element.querySelector("input[type='radio']");
            if (radio.checked) {
                seleccionado = element
            }
        });

        if (seleccionado) {
            lista.insertBefore(nuevoLi, seleccionado);
        } else {
            lista.appendChild(nuevoLi);
        }
    });

    document.getElementById("btn-subir").addEventListener("click", () => {
        let lista = document.getElementById("lista-contactos");
        let seleccionado = null;
        document.querySelectorAll("li").forEach(element => {
            let radio = element.querySelector("input[type='radio']");
            if (radio.checked) {
                seleccionado = element
            }
        });

        if (seleccionado && seleccionado.previousElementSibling) {
            lista.insertBefore(seleccionado, seleccionado.previousElementSibling);
        }
    });

    document.getElementById("btn-bajar").addEventListener("click", () => {
        let lista = document.getElementById("lista-contactos");
        let seleccionado = null;
        document.querySelectorAll("li").forEach(element => {
            let radio = element.querySelector("input[type='radio']");
            if (radio.checked) {
                seleccionado = element
            }
        });

        if (seleccionado && seleccionado.nextElementSibling) {
            lista.insertBefore(seleccionado, seleccionado.nextElementSibling.nextElementSibling);
        }
    });
}