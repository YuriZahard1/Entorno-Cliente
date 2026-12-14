
window.onload = () => {

    document.getElementById("btn-anadir").addEventListener("click", () => {
        let texto = document.getElementById("input-tarea").value;
        let lista = document.getElementById("lista-tareas");
        let nuevoLi = document.createElement("li");
        nuevoLi.innerHTML = "<input type='checkbox' class='check-item'> <span>" + texto + "</span>"
        lista.appendChild(nuevoLi);

    });



    document.getElementById("btn-borrar").addEventListener("click", () => {
        let lista = document.getElementById("lista-tareas");
        document.querySelectorAll("li").forEach(element => {
            let checkbox = element.querySelector("input[type='checkbox']");
            if (checkbox.checked) {
                if (lista.firstElementChild == element) {
                    element.checked = false;
                    console.log("No puedes eliminar este elemento");
                } else {
                    element.remove();
                }
            }
        });

    });



    document.getElementById("check-todos").addEventListener("click", () => {
        if (document.getElementById("check-todos").checked) {
            document.querySelectorAll("input[type='checkbox']").forEach(element => {
                element.checked = true;
            });
        } else {
            document.querySelectorAll("input[type='checkbox']").forEach(element => {
                element.checked = false;
            });
        }
    });









}