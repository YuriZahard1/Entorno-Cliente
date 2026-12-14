const añadir = document.getElementById("añadir");
const borrar = document.getElementById("borrar");
const texto = document.getElementById("texto");
const lista = document.getElementById("lista");
const todos = document.getElementById("todos");
const checkBox = "<input type='checkbox' id='todos'>";

window.onload = () => {
  añadir.addEventListener("click", () => {
    let nuevoLi = document.createElement("li");
    nuevoLi.innerHTML = checkBox + texto.value;
    lista.appendChild(nuevoLi);
  });

  todos.addEventListener("click", () => {
    if (todos.checked) {
      document.querySelectorAll('input[type="checkbox"]').forEach((element) => {
        element.checked = true;
      });
    } else {
      document.querySelectorAll('input[type="checkbox"]').forEach((element) => {
        element.checked = false;
      });
    }
  });

  borrar.addEventListener("click", () => {
    document.querySelectorAll('input[type="checkbox"]').forEach((element) => {
      if (todos.checked) {
        todos.checked = false;
      }
      if (element.checked) {
        element.parentElement.remove();
      }
    });
  });
  lista.addEventListener("change", () => {
    const a = Array.from(document.querySelectorAll('input[type="checkbox"]'));
    borrar.disabled = !a.some((element) => element.checked);
  });
};
