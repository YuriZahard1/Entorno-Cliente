window.onload = () => {
    const nombreProducto = document.getElementById("input-producto");
    const cantidad = document.getElementById("input-cantidad");
    const precio = document.getElementById("input-precio");
    const tbody = document.getElementById("cuerpo-tabla");
    const btnSubir = document.getElementById("btn-subir");
    const btnBajar = document.getElementById("btn-bajar");
    const btnEliminar = document.getElementById("btn-eliminar");
    const checkTodos = document.getElementById("check-todos");
    const totalGeneral = document.getElementById("total-general");

    btnSubir.disabled = true;

    function calcularTotal() {
        let suma = 0;
        tbody.querySelectorAll("tr").forEach(element => {
            let subtotalTexto = element.lastElementChild.textContent;
            suma += parseFloat(subtotalTexto);
        });
        totalGeneral.textContent = suma;
    }

    // Calculamos el total de las 3 filas que ya vienen en el HTML
    calcularTotal();

    document.getElementById("btn-anadir").addEventListener("click", () => {
        let subtotal = cantidad.value * precio.value;
        let repetido = false;

        tbody.querySelectorAll("tr").forEach(element => {
            let nombretd = element.firstElementChild.nextElementSibling;
            if (nombretd.textContent == nombreProducto.value) {
                repetido = true;
                alert("ESTA REPETIDOOOOOOO");
            }
        });

        if (!repetido) {
            let tr = document.createElement("tr");

            tr.innerHTML = "<td><input type='checkbox' class='check-fila'></td>" +
                "<td>" + nombreProducto.value + "</td>" +
                "<td>" + cantidad.value + "</td>" +
                "<td>" + precio.value + " €</td>" +
                "<td>" + subtotal + " €</td>";

            tbody.appendChild(tr);
            calcularTotal();
        }
    });

    btnSubir.addEventListener("click", () => {
        let seleccionado = null;

        tbody.querySelectorAll("tr").forEach(element => {
            let checkbox = element.querySelector("input[type='checkbox']");
            if (checkbox && checkbox.checked) {
                seleccionado = element;
            }
        });

        if (seleccionado && seleccionado.previousElementSibling) {
            tbody.insertBefore(seleccionado, seleccionado.previousElementSibling);
        }
    });

    btnBajar.addEventListener("click", () => {
        let seleccionado = null;

        tbody.querySelectorAll("tr").forEach(element => {
            let checkbox = element.querySelector("input[type='checkbox']");
            if (checkbox && checkbox.checked) {
                seleccionado = element;
            }
        });

        if (seleccionado && seleccionado.nextElementSibling) {
            tbody.insertBefore(seleccionado, seleccionado.nextElementSibling.nextElementSibling);
        }
    });

    btnEliminar.addEventListener("click", () => {
        tbody.querySelectorAll("tr").forEach(element => {
            let checkbox = element.querySelector("input[type='checkbox']");
            if (checkbox && checkbox.checked) {
                element.remove();
            }
        });

        btnSubir.disabled = true;
        btnBajar.disabled = true;
        btnEliminar.disabled = true;
        checkTodos.checked = false;
        calcularTotal();
    });

    checkTodos.addEventListener("change", () => {
        const checkboxes = tbody.querySelectorAll("input[type='checkbox']");
        
        checkboxes.forEach(cb => {
            cb.checked = checkTodos.checked;
        });

        const activar = checkTodos.checked && checkboxes.length > 0;
        btnSubir.disabled = !activar;
        btnBajar.disabled = !activar;
        btnEliminar.disabled = !activar;
    });

    tbody.addEventListener("change", () => {
        const checkboxes = Array.from(tbody.querySelectorAll("input[type='checkbox']"));
        const hayMarcados = checkboxes.some(cb => cb.checked);

        btnSubir.disabled = !hayMarcados;
        btnBajar.disabled = !hayMarcados;
        btnEliminar.disabled = !hayMarcados;
    });
};