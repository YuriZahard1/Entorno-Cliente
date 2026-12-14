/* =====================================================================================
   CHULETA EXAMEN - DESARROLLO WEB ENTORNO CLIENTE (JavaScript)
   Solo con lo que hemos usado en clase (vuestros ejercicios, soluciones y proyectos).
   =====================================================================================

   CÓMO SE USA (Ctrl + F):

     1) ¿Sabes el MÉTODO?  → escribe  // @  y pegado el nombre  (ej: barra barra espacio @insertBefore)
        Te sale PARA QUÉ VALE, CÓMO se escribe y un ejemplo para copiar y pegar.

     2) ¿Sabes lo que quieres HACER?  → escribe  // ###  y lo que quieres.
        Ejemplos de lo que va detrás:  borrar td · borrar checkbox · marcar todos ·
                                       fila en posicion x · mover fila de x a y · ej carrito
        Encima de cada ejemplo pone PARA QUÉ VALE y los métodos que USA (búscalos con // @).

     Con "// " delante solo hay UN resultado (el bueno). Sin tildes: boton, parrafo,
     posicion. Para AÑADIR vale también "anadir". Mayúsculas o minúsculas da igual.

   Cada ejemplo va dentro de unas llaves { ... } para que no choquen las variables.
   Copia SOLO lo de dentro de las llaves y cambia los id por los de tu HTML.
   ===================================================================================== */



/* #####################################################################################
   DICCIONARIO DE MÉTODOS  (solo los que hemos usado en clase)
   Busca  // @  + el nombre del método.
   ##################################################################################### */

/* ============================ EMPEZAR ============================ */

// @window.onload
// PARA QUÉ VALE: esperar a que cargue el HTML antes de ejecutar tu JS. TODO va aquí dentro.
// CÓMO: window.onload = () => { ...todo tu código... };
{
    window.onload = () => {
        // aquí dentro todo el código
    };
    // También vale:  window.addEventListener('load', () => { ... });
}

// @defer
// PARA QUÉ VALE: en el <script> del HTML, que el JS espere a que cargue la página (como onload).
// CÓMO: <script src="script.js" defer></script>
{
    // Con defer ya puedes coger elementos fuera de window.onload:
    const lista = document.getElementById("lista");
}

/* ============================ COGER ELEMENTOS ============================ */

// @getElementById
// PARA QUÉ VALE: coger UN elemento por su id.
// CÓMO: document.getElementById("id")   (sin #)
{
    let boton = document.getElementById("miBoton");
}

// @querySelector
// PARA QUÉ VALE: coger el PRIMER elemento que cumpla un selector CSS (#id, .clase, etiqueta).
// CÓMO: document.querySelector("selector")   o   elemento.querySelector("selector")
{
    let tbody = document.querySelector("#tabla tbody");
    let li = document.querySelector("li");
    let radio = li.querySelector("input[type='radio']");   // buscar DENTRO de un elemento
}

// @querySelectorAll
// PARA QUÉ VALE: coger TODOS los que cumplan un selector. Tiene forEach (pero no map/filter).
// CÓMO: document.querySelectorAll("selector").forEach(element => { ... });
{
    document.querySelectorAll("li").forEach(element => {
        console.log(element.textContent);
    });
    let marcados = document.querySelectorAll("input[type='checkbox']:checked");
    let filas = document.querySelectorAll("#tabla tbody tr");
}

// @document.links
// PARA QUÉ VALE: todos los enlaces <a href> de la página. Para forEach → Array.from.
// CÓMO: Array.from(document.links).forEach(element => { ... });
{
    Array.from(document.links).forEach(element => {
        console.log(element.href);
    });
}

// @document.images
// PARA QUÉ VALE: todas las imágenes <img> de la página. Para forEach → Array.from.
// CÓMO: Array.from(document.images).forEach(element => { ... });
{
    Array.from(document.images).forEach(element => {
        element.addEventListener("click", function () {
            this.parentNode.remove();
        });
    });
}

/* ================================ EVENTOS ================================ */

// @addEventListener
// PARA QUÉ VALE: ejecutar código cuando pasa algo en un elemento.
//   Eventos usados en clase: click, change, input, blur, focus, keydown, keyup,
//   mouseover, mouseout, mousedown, mouseup, mousemove, submit, reset, select, load
// CÓMO: elemento.addEventListener("evento", () => { ... });
{
    document.getElementById("miBoton").addEventListener("click", () => {
        alert("Has pulsado el botón");
    });
}

// @onclick
// PARA QUÉ VALE: poner UN click. Si lo vuelves a poner, SUSTITUYE al anterior (no se duplica).
//   Por eso es el bueno para la función que vuelve a poner eventos tras un innerHTML +=.
// CÓMO: elemento.onclick = function () { ... };
{
    document.getElementById("miBoton").onclick = function () {
        alert("click");
    };
}

// @this
// PARA QUÉ VALE: dentro de function () {} es el elemento que tiene el evento.
//   ¡OJO! En una flecha () => {} NO funciona: usa la variable del elemento.
// CÓMO: el.addEventListener("click", function () { this... });
{
    document.getElementById("fname").addEventListener("blur", function () {
        this.value = this.value.toUpperCase();
    });
}

// @preventDefault
// PARA QUÉ VALE: impedir lo que haría el navegador (que un enlace navegue, que un form se envíe).
// CÓMO: el.addEventListener("click", (event) => { event.preventDefault(); });
{
    document.getElementById("formulario").addEventListener("submit", (event) => {
        if (!confirm("¿Quieres enviar el formulario?")) {
            event.preventDefault();
        }
    });
}

// @selectionStart
// PARA QUÉ VALE: posición donde empieza (selectionEnd = acaba) el texto seleccionado en un input.
// CÓMO: el.addEventListener("select", function () { this.selectionStart ... });
{
    document.getElementById("miTextarea").addEventListener("select", function () {
        let seleccionado = this.value.substring(this.selectionStart, this.selectionEnd);
        console.log(seleccionado);
    });
}

/* ========================= CREAR / METER / BORRAR ========================= */

// @createElement
// PARA QUÉ VALE: crear una etiqueta nueva. No se ve hasta que la metes con appendChild / insertBefore.
// CÓMO: let nuevoLi = document.createElement("li");
{
    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Nuevo";
    document.getElementById("lista").appendChild(nuevoLi);
}

// @appendChild
// PARA QUÉ VALE: meter un elemento AL FINAL dentro de otro.
//   Si el elemento YA estaba en la página, lo MUEVE (no lo copia).
// CÓMO: padre.appendChild(hijo);
{
    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Al final";
    document.getElementById("lista").appendChild(nuevoLi);
}

// @append
// PARA QUÉ VALE: como appendChild, pero también acepta texto.
// CÓMO: padre.append(elemento);   padre.append("texto");
{
    let li = document.createElement("li");
    li.append("Texto del li");
    document.getElementById("list").append(li);
}

// @insertBefore
// PARA QUÉ VALE: meter un elemento DELANTE de otro → insertar en la posición X, subir, bajar.
//   Si el segundo es null (no hay siguiente), lo mete al final.
// CÓMO: padre.insertBefore(NUEVO, DELANTE_DE_ESTE);
{
    let lista = document.getElementById("list");
    let lis = Array.from(document.querySelectorAll("li"));
    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = "En la posición 2";
    lista.insertBefore(nuevoLi, lis[1]);
    // DETRÁS de uno:  lista.insertBefore(nuevoLi, lis[1].nextElementSibling);
}

// @remove
// PARA QUÉ VALE: borrar un elemento de la página.
// CÓMO: elemento.remove();
{
    document.getElementById("borrame").remove();
}

// @removeChild
// PARA QUÉ VALE: borrar un hijo desde su padre.
// CÓMO: padre.removeChild(hijo);
{
    const lista = document.getElementById("list");
    const lis = Array.from(document.querySelectorAll("li"));
    lista.removeChild(lis[0]);
}

// @replaceChild
// PARA QUÉ VALE: sustituir un hijo por otro nuevo.
// CÓMO: padre.replaceChild(NUEVO, VIEJO);
{
    const lista = document.getElementById("list");
    const lis = Array.from(document.querySelectorAll("li"));
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Sustituto";
    lista.replaceChild(nuevoLi, lis[0]);
}

// @cloneNode
// PARA QUÉ VALE: COPIAR un elemento. true = con todo lo de dentro. (No copia los eventos.)
// CÓMO: let copia = elemento.cloneNode(true);
{
    const lista = document.getElementById("list");
    const lis = Array.from(document.querySelectorAll("li"));
    const clone = lis[0].cloneNode(true);
    lista.appendChild(clone);
}

/* ========================= CONTENIDO Y VALORES ========================= */

// @innerHTML
// PARA QUÉ VALE: leer o poner HTML dentro de un elemento.
//   = ""  lo vacía.    +=  añade al final (¡pero borra los eventos de lo que había!).
// CÓMO: el.innerHTML = "<li>hola</li>";   el.innerHTML += "...";
{
    let lista = document.getElementById("list");
    lista.innerHTML += "<li>Nuevo</li>";
    lista.innerHTML = "";
}

// @textContent
// PARA QUÉ VALE: leer o poner SOLO texto en un elemento (div, p, td, li, span, option...).
// CÓMO: el.textContent = "texto";
{
    document.getElementById("total").textContent = "20.00";
    let nombre = document.querySelector("td").textContent;
}

// @innerText
// PARA QUÉ VALE: como textContent (texto). Lo usamos en el ejercicio de los divs con números.
// CÓMO: el.innerText = "texto";
{
    document.getElementById("firstDiv").innerText = 5;
}

// @value
// PARA QUÉ VALE: lo escrito en un input / textarea, o el value de la opción elegida en un select.
//   ¡Siempre es TEXTO! Para números: Number(...) o parseInt(...)
// CÓMO: let x = input.value;   input.value = "";
{
    let nombre = document.getElementById("nombre").value;
    let unidades = Number(document.getElementById("unidades").value);
    document.getElementById("nombre").value = "";
}

// @checked
// PARA QUÉ VALE: saber o cambiar si un checkbox / radio está marcado (true / false).
// CÓMO: if (checkbox.checked) ...   checkbox.checked = true;
{
    let checkbox = document.getElementById("check-todos");
    if (checkbox.checked) console.log("marcado");
    checkbox.checked = false;
}

// @selected
// PARA QUÉ VALE: saber si una <option> de un select es la elegida.
// CÓMO: if (element.selected) ...
{
    document.querySelectorAll("option").forEach(element => {
        if (element.selected) console.log(element.value);
    });
}

// @selectedIndex
// PARA QUÉ VALE: posición de la opción elegida en un select (0 = la primera).
// CÓMO: select.options[select.selectedIndex]
{
    let desplegable1 = document.getElementById("desplegable1");
    let elegida = desplegable1.options[desplegable1.selectedIndex];
    console.log(elegida.value, elegida.textContent);
}

// @options
// PARA QUÉ VALE: las <option> de un select (options[0], options.length).
// CÓMO: select.options[i]
{
    let s = document.getElementById("desplegable1");
    console.log(s.options.length, s.options[0].textContent);
}

// @disabled
// PARA QUÉ VALE: deshabilitar / habilitar un botón o input.
// CÓMO: el.disabled = true;   el.disabled = false;
{
    document.getElementById("EliminarFila").disabled = false;
}

// @length
// PARA QUÉ VALE: cuántos hay (elementos de un array, de un querySelectorAll, letras de un texto).
// CÓMO: algo.length
{
    let cuantos = document.querySelectorAll("li").length;
    let letras = "hola".length;
}

/* ========================= ATRIBUTOS, CLASES, ESTILO ========================= */

// @setAttribute
// PARA QUÉ VALE: poner o cambiar un atributo HTML (type, src, href, id, uno inventado...).
// CÓMO: el.setAttribute("atributo", "valor");
{
    let checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    let img = document.createElement("img");
    img.setAttribute("src", "patata.jpg");
}

// @id
// PARA QUÉ VALE: leer o poner el id de un elemento (también vale .src, .href, .width...).
// CÓMO: el.id = "nuevo";   if (element.id == producto) ...
{
    let op = document.createElement("option");
    op.id = "Patata";
    let img = document.createElement("img");
    img.src = "x.png";
    img.width = 25;
}

// @className
// PARA QUÉ VALE: leer o poner la clase CSS (sustituye la que hubiera). Para mostrar/ocultar.
// CÓMO: el.className = "visible";
{
    let span = document.querySelector("span");
    if (span.className === "hidden") {
        span.className = "visible";
    } else {
        span.className = "hidden";
    }
}

// @classList
// PARA QUÉ VALE: añadir clases CSS sin quitar las que ya tiene.
// CÓMO: el.classList.add("clase1", "clase2");
{
    const miNodo = document.createElement("div");
    miNodo.classList.add("card", "col-sm-4");
}

// @style
// PARA QUÉ VALE: cambiar el CSS de un elemento. Los nombres con guion van juntos con mayúscula.
//   Usados: color, background, backgroundColor, borderColor, display, width
// CÓMO: el.style.backgroundColor = "yellow";
{
    let el = document.getElementById("fname");
    el.style.color = "blue";
    el.style.background = "yellow";
    el.style.borderColor = "red";
    el.style.width = "750px";
    el.style.display = "none";      // ocultar   ("block" = mostrar)
}

/* ============================ MOVERSE POR EL DOM ============================ */

// @parentNode
// PARA QUÉ VALE: el PADRE de un elemento (ej: el li de una imagen papelera).
// CÓMO: el.parentNode
{
    Array.from(document.images).forEach(element => {
        element.addEventListener("click", function () {
            const lista = document.getElementById("list");
            lista.removeChild(this.parentNode);
        });
    });
}

// @parentElement
// PARA QUÉ VALE: el PADRE de un elemento (igual que parentNode). Ej: el li de un checkbox.
// CÓMO: el.parentElement
{
    document.querySelectorAll('input[type="checkbox"]').forEach(element => {
        if (element.checked) element.parentElement.remove();     // borra el li del checkbox
    });
}

// @children
// PARA QUÉ VALE: los HIJOS de un elemento (para forEach → Array.from). children[3] = el cuarto.
// CÓMO: el.children[0]   Array.from(el.children)
{
    let fila = document.querySelector("#tabla tbody tr");
    let importe = Number(fila.children[3].textContent);
    Array.from(document.getElementById("carrito").children).forEach(li => console.log(li.textContent));
}

// @firstElementChild
// PARA QUÉ VALE: el PRIMER hijo.
// CÓMO: el.firstElementChild
{
    let lista = document.getElementById("lista-tareas");
    let primero = lista.firstElementChild;
}

// @lastElementChild
// PARA QUÉ VALE: el ÚLTIMO hijo.
// CÓMO: el.lastElementChild
{
    let ultimo = document.getElementById("div1").lastElementChild;
}

// @nextElementSibling
// PARA QUÉ VALE: el hermano SIGUIENTE (el de abajo). null si es el último.
// CÓMO: el.nextElementSibling
{
    let tbody = document.getElementById("tabla").firstElementChild.nextElementSibling;   // thead → tbody
}

// @previousElementSibling
// PARA QUÉ VALE: el hermano ANTERIOR (el de arriba). null si es el primero.
// CÓMO: el.previousElementSibling
{
    let boton = document.querySelector("button");
    let precio = boton.previousElementSibling.textContent;
    let producto = boton.previousElementSibling.previousElementSibling.textContent;
}

// @closest
// PARA QUÉ VALE: subir por los padres hasta encontrar el que busco (tr, li, table...).
// CÓMO: el.closest("tr")
{
    Array.from(document.links).forEach(element => {
        element.addEventListener("click", function (event) {
            event.preventDefault();
            this.closest("tr").remove();
        });
    });
}

/* ================================== TABLAS ================================== */

// @cells
// PARA QUÉ VALE: las celdas de una fila <tr> (cells[0], cells.length).
// CÓMO: fila.cells[0].textContent
{
    const filas = document.querySelectorAll("#contenedor tr");
    const totalColumnas = filas[0].cells.length;
}

// @deleteCell
// PARA QUÉ VALE: borrar la celda de una posición (desde 0). En cada fila = borrar una columna.
// CÓMO: fila.deleteCell(posicion);
{
    const filas = document.querySelectorAll("#contenedor tr");
    for (let i = 0; i < filas.length; i++) {
        filas[i].deleteCell(0);         // borra la primera columna
    }
}

/* ================================== ARRAYS ================================== */

// @Array.from
// PARA QUÉ VALE: convertir lo de querySelectorAll / children / links / images en ARRAY
//   (para usar filter, map, indexOf...). También crear [1, 2, ..., n].
// CÓMO: Array.from(coleccion)
{
    const lis = Array.from(document.querySelectorAll("li"));
    const paginas = Array.from(new Array(5), (elemento, indice) => indice + 1);   // [1,2,3,4,5]
}

// @forEach
// PARA QUÉ VALE: recorrer todos los elementos uno a uno.
// CÓMO: array.forEach((elemento, indice) => { ... });
{
    ["Andrés", "Sofía"].forEach((nombre, indice) => {
        console.log(`¡Felicidades ${nombre}! Premio número ${indice + 1}`);
    });
}

// @map
// PARA QUÉ VALE: transformar cada elemento → array NUEVO del mismo tamaño.
// CÓMO: let nuevo = array.map(x => ...);
{
    const preciosEUR = [1.0, 1.5].map(precio => (precio * 0.92).toFixed(2) + "€");
}

// @filter
// PARA QUÉ VALE: quedarse SOLO con los que cumplen la condición.
// CÓMO: let algunos = array.filter(x => condicion);
{
    const productos = [{ nombre: "camiseta", precio: 15 }, { nombre: "zapatos", precio: 50 }];
    const caros = productos.filter(prod => prod.precio > 20);
}

// @reduce
// PARA QUÉ VALE: juntar todo en UN valor (sumar totales). El 0 del final es el valor inicial.
// CÓMO: array.reduce((acumulador, x) => acumulador + x, 0);
{
    const carrito = [{ precio: 15, cantidad: 2 }, { precio: 2, cantidad: 5 }];
    const total = carrito.reduce((acumulador, item) => acumulador + item.precio * item.cantidad, 0);
}

// @find
// PARA QUÉ VALE: el PRIMER elemento que cumple la condición (o undefined).
// CÓMO: array.find(x => condicion)
{
    const comentarios = [{ id: 101, texto: "Me encanta" }, { id: 102, texto: "una bofetada" }];
    const toxico = comentarios.find(c => c.texto.includes("bofetada"));
}

// @findIndex
// PARA QUÉ VALE: la POSICIÓN del primero que cumple (o -1).
// CÓMO: array.findIndex(x => condicion)
{
    const comentarios = [{ id: 101, texto: "Me encanta" }, { id: 102, texto: "una bofetada" }];
    const indice = comentarios.findIndex(c => c.texto.includes("bofetada"));   // 1
}

// @some
// PARA QUÉ VALE: ¿ALGUNO cumple? → true / false (ideal para "¿ya existe?").
// CÓMO: array.some(x => condicion)
{
    const hayVip = [{ vip: false }, { vip: true }].some(p => p.vip);
}

// @every
// PARA QUÉ VALE: ¿TODOS cumplen? → true / false.
// CÓMO: array.every(x => condicion)
{
    const todosSeguros = [{ check: true }, { check: true }].every(p => p.check);
}

// @includes
// PARA QUÉ VALE: ¿contiene este valor? Sirve en arrays y en textos.
// CÓMO: array.includes(valor)   texto.includes("trozo")
{
    const esSpam = ["trashmail.com", "tempmail.org"].includes("tempmail.org");
    const tiene = "Le daría una bofetada".includes("bofetada");
}

// @indexOf
// PARA QUÉ VALE: posición de algo en un array o en un texto (-1 si no está).
// CÓMO: array.indexOf(valor)   texto.indexOf("(")
{
    let lis = Array.from(document.querySelectorAll("li"));
    let pos = lis.indexOf(document.querySelector("li"));    // 0
    let parentesis = "hola (x)".indexOf("(");               // 5
}

// @push
// PARA QUÉ VALE: añadir al FINAL de un array.
// CÓMO: array.push(valor);
{
    const posiciones = [];
    posiciones.push(3);
}

// @sort
// PARA QUÉ VALE: ordenar. Números: (a, b) => a - b.  Textos: (a, b) => a.localeCompare(b).
// CÓMO: array.sort((a, b) => a - b);
{
    let nums = [10, 1, 5].sort((a, b) => a - b);                       // [1, 5, 10]
    let textos = ["hola", "adeu"].sort((a, b) => b.localeCompare(a));  // al revés (Z → A)
}

// @join
// PARA QUÉ VALE: unir un array en un texto con un separador.
// CÓMO: array.join("-")
{
    const cadena2 = "hola".split("").join("-");   // "h-o-l-a"
}

// @Set
// PARA QUÉ VALE: quitar repetidos.
// CÓMO: Array.from(new Set(array))   o   [...new Set(array)]
{
    const inicialesUnicas = Array.from(new Set(["C", "A", "C"]));   // ["C", "A"]
}

// @typeof
// PARA QUÉ VALE: saber de qué tipo es algo: "string", "number", "boolean".
// CÓMO: typeof valor === "string"
{
    const textos = [true, 5, "hola"].filter(valor => typeof valor === "string");
}

/* ============================ TEXTOS Y NÚMEROS ============================ */

// @split
// PARA QUÉ VALE: partir un texto en un array.  split("") = letra a letra.
// CÓMO: texto.split("separador")
{
    let partes = "x2 - Patata - 1.5€".split(" - ");      // ["x2", "Patata", "1.5€"]
    const dominio = "usuario@tempmail.org".split("@")[1];
}

// @toUpperCase
// PARA QUÉ VALE: pasar un texto a MAYÚSCULAS.
// CÓMO: texto.toUpperCase()
{
    let m = "hola".toUpperCase();   // "HOLA"
}

// @trim
// PARA QUÉ VALE: quitar los espacios del principio y del final (para ver si un campo está vacío).
// CÓMO: if (valor.trim() === "") ...
{
    if (document.getElementById("nombre").value.trim() === "") alert("Rellena el nombre");
}

// @substring
// PARA QUÉ VALE: sacar un trozo de texto entre dos posiciones (la segunda no se incluye).
// CÓMO: texto.substring(desde, hasta)
{
    const cadena = "texto (dentro) más";
    const dentro = cadena.substring(cadena.indexOf("(") + 1, cadena.indexOf(")"));
}

// @slice
// PARA QUÉ VALE: sacar un trozo desde una posición (en textos y arrays).
// CÓMO: texto.slice(desde)
{
    let cantidad = Number("x3".slice(1));   // 3
}

// @search
// PARA QUÉ VALE: posición de un texto/letra dentro de otro (-1 si no está).
// CÓMO: texto.search("a")
{
    let pos = "murcielago".search("e");   // 5
}

// @localeCompare
// PARA QUÉ VALE: comparar textos para ordenarlos (respeta tildes).
// CÓMO: a.localeCompare(b)
{
    let ordenados = ["pera", "ajo"].sort((a, b) => a.localeCompare(b));
}

// @Number
// PARA QUÉ VALE: convertir texto a número (si no es número da NaN).
// CÓMO: Number(texto)
{
    let unidades = Number(document.getElementById("unidades").value);
}

// @parseInt
// PARA QUÉ VALE: convertir texto a número ENTERO (parseFloat = con decimales).
// CÓMO: parseInt(prompt("..."))
{
    let posicion = parseInt(prompt("¿Qué posición?"));
    let precio = parseFloat("1.5€");   // 1.5
}

// @isNaN
// PARA QUÉ VALE: comprobar si NO es un número.
// CÓMO: if (isNaN(valor)) ...
{
    let unidades = Number(document.getElementById("unidades").value);
    if (isNaN(unidades)) alert("No es un número");
}

// @toFixed
// PARA QUÉ VALE: dejar un número con X decimales.
// CÓMO: numero.toFixed(2)
{
    let total = (12.5).toFixed(2);   // "12.50"
}

// @Math.random
// PARA QUÉ VALE: número aleatorio. Con Math.floor sale entero.
// CÓMO: Math.floor(Math.random() * 3) + 1    → 1, 2 o 3
{
    let pc = Math.floor(Math.random() * 3) + 1;
    const num1 = parseInt(Math.random() * 9);   // 0..8 (como en el ejercicio 5.4)
}

// @Math.max
// PARA QUÉ VALE: el mayor de varios números.
// CÓMO: Math.max(a, b)
{
    let mayor = Math.max(3, 8);
}

/* ========================== VENTANAS, TIEMPO, FECHAS ========================== */

// @alert
// PARA QUÉ VALE: mostrar un mensaje.
// CÓMO: alert("texto");
{
    alert("Rellena todos los campos");
}

// @prompt
// PARA QUÉ VALE: pedir un dato al usuario (devuelve texto; null si cancela).
// CÓMO: let x = prompt("pregunta");
{
    const question = prompt("Texto a añadir: ");
}

// @confirm
// PARA QUÉ VALE: preguntar → true (Aceptar) / false (Cancelar).
// CÓMO: if (confirm("¿Seguro?")) ...
{
    let resetConfirm = confirm("¿Quieres resetear el formulario?");
}

// @document.write
// PARA QUÉ VALE: escribir directamente en la página (ejercicios sencillos).
// CÓMO: document.write("texto<br>");
{
    document.write("Hola<br>");
}

// @console.log
// PARA QUÉ VALE: mostrar algo en la consola (F12) para comprobar.
// CÓMO: console.log(variable);
{
    console.log("No puedes eliminar este elemento");
}

// @setTimeout
// PARA QUÉ VALE: ejecutar algo pasados X milisegundos. Llamándolo dentro de la función = reloj.
//   clearTimeout(id) lo cancela.
// CÓMO: let id = setTimeout(funcion, 1000);
{
    function actualiza() {
        document.getElementById("capa0").innerHTML = new Date().getSeconds();
        reloj = setTimeout(actualiza, 1000);     // se vuelve a llamar cada segundo
    }
    let reloj = setTimeout(actualiza, 1000);
    clearTimeout(reloj);
}

// @Date
// PARA QUÉ VALE: fechas y horas.
//   getDay() 0=domingo..6   getMonth() 0=enero..11 (¡suma 1!)   getDate() día del mes
//   getFullYear()  getHours()  getMinutes()  getSeconds()  getTime() (milisegundos)
//   setDate(...)  setSeconds(...)
// CÓMO: let fecha = new Date();   new Date(año, mes0a11, dia)
{
    let fecha = new Date();
    let texto = fecha.getDate() + "/" + (fecha.getMonth() + 1) + "/" + fecha.getFullYear();
    fecha.setDate(fecha.getDate() + 30);   // sumar 30 días
}

/* ================================== CLASES ================================== */

// @class
// PARA QUÉ VALE: crear un molde de objetos con atributos privados (#), get/set y métodos.
// CÓMO: class Nombre { #a; constructor(a) { this.#a = a; } get a() { return this.#a; } }
{
    class Articulo {
        #nombre;
        #precio;
        constructor(nombre, precio) {
            this.#nombre = nombre;
            this.#precio = precio;
        }
        get nombre() { return this.#nombre; }
        get precio() { return this.#precio; }
        set precio(precio) { this.#precio = precio; }
    }
    let articulo1 = new Articulo("Teclado", 25);
}

// @extends
// PARA QUÉ VALE: una clase hija que hereda de otra. En su constructor PRIMERO super(...).
// CÓMO: class Vaca extends Animal { constructor(a, b) { super(a); this.#b = b; } }
{
    class Animal {
        #nombre;
        constructor(nombre) { this.#nombre = nombre; }
        get nombre() { return this.#nombre; }
    }
    class Vaca extends Animal {
        #cantidadLeche;
        constructor(nombre, cantidadLeche) {
            super(nombre);
            this.#cantidadLeche = cantidadLeche;
        }
    }
}



/* #####################################################################################
   0. PLANTILLA
   ##################################################################################### */

// ### PLANTILLA BASE
// PARA QUÉ VALE: el esqueleto de siempre: esperar a que cargue la página y poner los eventos.
// USA: @getElementById, @addEventListener, @textContent
{
    window.onload = () => {

        // 1) Cojo el botón por su id   2) Le digo qué hacer al pulsarlo
        document.getElementById("miBoton").addEventListener("click", () => {

            // Leo lo que hay escrito en un input
            let texto = document.getElementById("miInput").value;

            // Lo pongo en un div
            document.getElementById("resultado").textContent = texto;
        });

    };
    // Si el JS va en otro archivo:  <script type="text/javascript" src="ej3.js"></script>
}

// ### ERRORES TIPICOS
// PARA QUÉ VALE: las cosas que hacen que "no funcione nada".
// USA: @querySelectorAll, @document.links, @document.images, @appendChild, @cloneNode, @innerHTML, @children, @Array.from, @forEach, @map
/*
   - "Cannot read properties of null" → falta window.onload o el id está mal escrito
                                         (¡mayúsculas cuentan!). Pasaba en ejExamen/ej2.
   - input.value SIEMPRE es texto      → "2" + "3" = "23". Usa Number() o parseInt().
   - querySelectorAll tiene forEach, pero NO filter/map/indexOf → Array.from(...)
   - document.links, document.images y .children NO tienen forEach → Array.from(...)
   - innerHTML += ...                  → los eventos que tenían los hijos SE PIERDEN.
                                         Vuelve a ponerlos (### EVENTOS EN ELEMENTOS NUEVOS).
   - En una flecha () => {} "this" NO es el elemento → usa function () { this... }
   - appendChild de algo que ya existe lo MUEVE. Para copiar: cloneNode(true).
   - Los meses de Date van de 0 a 11 (enero = 0).
   - document.querySelectorAll("li") coge TODOS los li de la página.
     Si hay varias listas: document.querySelectorAll("#lista li").
   - En ej4 se ponía element.checked = false al li: el checked es del checkbox, no del li.
*/



/* #####################################################################################
   ★ POSICIONES CON ARRAY (añadir / borrar / mover en la posición X) ★
   La idea siempre es la misma:
     1) Paso las filas (o los li) a ARRAY  →  let filas = Array.from(tbody.querySelectorAll("tr"));
     2) La posición es el índice del array  →  filas[pos - 1]
        (el usuario cuenta desde 1 y el array desde 0, por eso el "- 1")
     3) Hago la operación: insertBefore, remove, replaceChild, appendChild...
   ##################################################################################### */

// ### ARRAY DE FILAS
// PARA QUÉ VALE: sacar las filas (o li) en un array para trabajar por posición.
// USA: @querySelector, @querySelectorAll, @children, @Array.from
{
    let tbody = document.querySelector("#tabla tbody");   // aunque no lo escribas, el navegador crea <tbody>

    let filas = Array.from(tbody.querySelectorAll("tr"));        // filas del cuerpo
    let filas2 = Array.from(tbody.children);                     // igual
    let todas = Array.from(document.querySelectorAll("#tabla tr")); // CON la fila de títulos

    let lis = Array.from(document.querySelectorAll("#lista li")); // para listas

    filas.length;                    // cuántas hay
    filas[0];                        // la primera
    filas[filas.length - 1];         // la última

    // ¡OJO! El array es una foto del momento: si añades o borras, vuelve a hacer Array.from.
}

// ### PEDIR POSICION
// PARA QUÉ VALE: pedir una posición con prompt y comprobar que existe.
// USA: @querySelectorAll, @textContent, @Array.from, @parseInt, @console.log
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));
    const n = parseInt(prompt("¿Qué fila? (1-" + filas.length + ")"));

    if (n >= 1 && n <= filas.length) {
        console.log(filas[n - 1].textContent);
    } else {
        alert("Número no válido");
    }

    // Otra forma de comprobarlo (como en el 5.3): si existe esa posición del array
    // if (filas[n - 1]) { ... } else { alert("posición no válida"); }
}

// ### FILA EN POSICION X
// PARA QUÉ VALE: añadir una fila nueva en la posición que diga el usuario.
// USA: @querySelector, @querySelectorAll, @createElement, @appendChild, @insertBefore, @innerHTML, @nextElementSibling, @Array.from, @parseInt
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));
    const pos = parseInt(prompt("¿En qué posición? (1-" + (filas.length + 1) + ")"));

    // Creo la fila nueva
    const nuevaFila = document.createElement("tr");
    nuevaFila.innerHTML = "<td>" + prompt("Nombre:") + "</td><td>" + prompt("Email:") + "</td>";

    if (filas[pos - 1]) {
        tbody.insertBefore(nuevaFila, filas[pos - 1]);   // se pone DELANTE de la que estaba ahí
    } else if (pos === filas.length + 1) {
        tbody.appendChild(nuevaFila);                    // una más que el total = al final
    } else {
        alert("posición no válida");
    }

    // DEBAJO de la fila X (en vez de en su sitio):
    // tbody.insertBefore(nuevaFila, filas[pos - 1].nextElementSibling);
}

// ### BORRAR FILA POSICION X
// PARA QUÉ VALE: borrar la fila que diga el usuario.
// USA: @querySelectorAll, @remove, @Array.from, @parseInt
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));
    const n = parseInt(prompt("¿Qué fila quieres eliminar? (1-" + filas.length + ")"));

    if (n >= 1 && n <= filas.length) {
        filas[n - 1].remove();
    } else {
        alert("Número no válido");
    }
}

// ### REEMPLAZAR FILA POSICION X
// PARA QUÉ VALE: sustituir la fila X por una nueva.
// USA: @querySelector, @querySelectorAll, @createElement, @replaceChild, @innerHTML, @textContent, @cells, @Array.from, @parseInt
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));
    const pos = parseInt(prompt("¿Qué fila sustituyes?"));

    const nuevaFila = document.createElement("tr");
    nuevaFila.innerHTML = "<td>Nuevo</td><td>nuevo@mail.com</td>";

    if (filas[pos - 1]) {
        tbody.replaceChild(nuevaFila, filas[pos - 1]);   // replaceChild(NUEVA, VIEJA)
    } else {
        alert("posición no válida");
    }
    // Solo cambiar una celda: filas[pos - 1].cells[0].textContent = "Nuevo nombre";
}

// ### CLONAR FILA POSICION X
// PARA QUÉ VALE: duplicar la fila X (al final o justo debajo).
// USA: @querySelector, @querySelectorAll, @appendChild, @insertBefore, @cloneNode, @nextElementSibling, @Array.from, @parseInt
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));
    const pos = parseInt(prompt("¿De qué posición quieres clonar?"));

    if (filas[pos - 1]) {
        const clone = filas[pos - 1].cloneNode(true);
        tbody.appendChild(clone);                                      // al final
        // tbody.insertBefore(clone, filas[pos - 1].nextElementSibling); // justo debajo
    }
    // La copia NO tiene los eventos → ### EVENTOS EN ELEMENTOS NUEVOS
}

// ### MOVER FILA DE X A Y
// PARA QUÉ VALE: llevar una fila de una posición a otra.
// USA: @querySelector, @querySelectorAll, @appendChild, @insertBefore, @firstElementChild, @nextElementSibling, @Array.from, @parseInt
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));
    const desde = parseInt(prompt("¿Qué fila mueves?"));
    const hasta = parseInt(prompt("¿A qué posición?"));

    if (filas[desde - 1] && filas[hasta - 1] && desde !== hasta) {
        if (desde < hasta) {
            // Bajando: la pongo DETRÁS de la que está en el destino
            tbody.insertBefore(filas[desde - 1], filas[hasta - 1].nextElementSibling);
        } else {
            // Subiendo: la pongo DELANTE de la que está en el destino
            tbody.insertBefore(filas[desde - 1], filas[hasta - 1]);
        }
    } else {
        alert("posiciones no válidas");
    }

    // Mover la fila X al final:      tbody.appendChild(filas[desde - 1]);
    // Mover la fila X al principio:  tbody.insertBefore(filas[desde - 1], tbody.firstElementChild);
    // Mover a OTRA tabla:            document.querySelector("#tabla2 tbody").appendChild(filas[desde - 1]);
}

// ### INTERCAMBIAR FILAS
// PARA QUÉ VALE: cambiar de sitio la fila X y la fila Y.
// USA: @querySelector, @querySelectorAll, @insertBefore, @nextElementSibling, @Array.from, @parseInt
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));
    let a = parseInt(prompt("Primera fila:")) - 1;     // paso a índice (desde 0)
    let b = parseInt(prompt("Segunda fila:")) - 1;

    if (filas[a] && filas[b] && a !== b) {
        if (a > b) { let aux = a; a = b; b = aux; }     // que a sea la de arriba
        const despuesDeB = filas[b].nextElementSibling; // me guardo dónde estaba b
        tbody.insertBefore(filas[b], filas[a]);         // b sube al sitio de a
        tbody.insertBefore(filas[a], despuesDeB);       // a baja al sitio de b
    }
}

// ### SUBIR BAJAR
// PARA QUÉ VALE: mover el elemento seleccionado una posición arriba o abajo (ej3 del examen).
// USA: @getElementById, @querySelector, @querySelectorAll, @insertBefore, @nextElementSibling, @previousElementSibling, @forEach
{
    let lista = document.getElementById("lista-contactos");
    let seleccionado = null;
    document.querySelectorAll("#lista-contactos li").forEach(element => {
        let radio = element.querySelector("input[type='radio']");
        if (radio.checked) {
            seleccionado = element;
        }
    });

    // SUBIR: lo meto delante del de arriba
    if (seleccionado && seleccionado.previousElementSibling) {
        lista.insertBefore(seleccionado, seleccionado.previousElementSibling);
    }

    // BAJAR: lo meto delante del que está DOS por debajo
    if (seleccionado && seleccionado.nextElementSibling) {
        lista.insertBefore(seleccionado, seleccionado.nextElementSibling.nextElementSibling);
    }
}

// ### POSICION DE FILA PULSADA
// PARA QUÉ VALE: saber en qué posición está la fila (o li) que se ha pulsado.
// USA: @querySelector, @querySelectorAll, @addEventListener, @closest, @Array.from, @forEach, @indexOf, @console.log
{
    const tbody = document.querySelector("#tabla tbody");

    tbody.querySelectorAll("tr").forEach(fila => {
        fila.addEventListener("click", function () {
            const filas = Array.from(tbody.querySelectorAll("tr"));
            const posicion = filas.indexOf(this);            // desde 0
            alert("Has pulsado la fila " + (posicion + 1));
        });
    });

    // Desde un botón que está dentro de la fila
    tbody.querySelectorAll("button").forEach(boton => {
        boton.addEventListener("click", function () {
            const filas = Array.from(tbody.querySelectorAll("tr"));
            const posicion = filas.indexOf(this.closest("tr"));
            console.log("Fila", posicion + 1);
        });
    });
}

// ### BUSCAR FILA POR TEXTO
// PARA QUÉ VALE: encontrar la fila que tiene un texto (y su posición).
// USA: @querySelectorAll, @textContent, @children, @Array.from, @filter, @find, @findIndex, @includes, @toUpperCase
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));
    const buscado = prompt("¿Qué nombre buscas?");

    const fila = filas.find(f => f.children[0].textContent === buscado);       // la fila
    const pos = filas.findIndex(f => f.children[0].textContent === buscado);   // su posición (-1 si no)

    if (fila) {
        fila.style.backgroundColor = "yellow";
        alert(buscado + " está en la fila " + (pos + 1));
    } else {
        alert("No encontrado");
    }

    // Sin importar mayúsculas: paso los dos a mayúsculas
    const coinciden = filas.filter(f => f.textContent.toUpperCase().includes(buscado.toUpperCase()));
}

// ### BORRAR FILAS QUE CUMPLAN
// PARA QUÉ VALE: borrar todas las filas que cumplen algo (marcadas, precio > X, pares...).
// USA: @querySelector, @querySelectorAll, @remove, @textContent, @children, @Array.from, @forEach, @filter
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));

    // Las que tienen el checkbox marcado
    filas.filter(f => f.querySelector("input[type='checkbox']").checked).forEach(f => f.remove());

    // Las de precio (columna 2) mayor que 100
    filas.filter(f => Number(f.children[1].textContent) > 100).forEach(f => f.remove());

    // Las pares (2ª, 4ª...) → índice impar
    filas.filter((f, indice) => indice % 2 === 1).forEach(f => f.remove());
}

// ### ORDENAR FILAS
// PARA QUÉ VALE: ordenar las filas de una tabla por una columna.
// USA: @querySelector, @querySelectorAll, @appendChild, @textContent, @children, @Array.from, @forEach, @sort, @localeCompare
{
    const tbody = document.querySelector("#tabla tbody");
    const filas = Array.from(tbody.querySelectorAll("tr"));

    // Por texto de la columna 0 (A → Z)
    filas.sort((a, b) => a.children[0].textContent.localeCompare(b.children[0].textContent));

    // Por número de la columna 2 (de menor a mayor):
    // filas.sort((a, b) => Number(a.children[2].textContent) - Number(b.children[2].textContent));

    // Las vuelvo a meter en orden: appendChild de algo que ya existe lo MUEVE al final
    filas.forEach(f => tbody.appendChild(f));
}

// ### SUMAR FILAS CON REDUCE
// PARA QUÉ VALE: total de una columna (importe del carrito).
// USA: @getElementById, @querySelectorAll, @textContent, @children, @Array.from, @forEach, @reduce, @toFixed
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));

    const total = filas.reduce((acumulador, f) => acumulador + Number(f.children[3].textContent), 0);

    // Lo mismo con forEach
    let total2 = 0;
    filas.forEach(f => total2 += Number(f.children[3].textContent));

    document.getElementById("total").textContent = total.toFixed(2);
}

// ### CELDA EN POSICION
// PARA QUÉ VALE: leer, cambiar o borrar la celda de la fila X y columna Y.
// USA: @querySelectorAll, @textContent, @cells, @deleteCell, @Array.from, @parseInt, @console.log
{
    const filas = Array.from(document.querySelectorAll("#tabla tr"));
    const f = parseInt(prompt("Fila:")) - 1;
    const c = parseInt(prompt("Columna:")) - 1;

    if (filas[f] && filas[f].cells[c]) {
        console.log(filas[f].cells[c].textContent);     // leer
        filas[f].cells[c].textContent = "nuevo";        // cambiar
        // filas[f].deleteCell(c);                      // borrar la celda
    } else {
        alert("No existe esa celda");
    }
}

// ### BORRAR COLUMNA
// PARA QUÉ VALE: borrar la columna X entera (Ex 5.5): deleteCell en CADA fila.
// USA: @querySelectorAll, @cells, @deleteCell, @parseInt
{
    const filas = document.querySelectorAll("#contenedor tr");
    const totalColumnas = filas[0].cells.length;
    const n = parseInt(prompt("¿Qué columna quieres eliminar? (1-" + totalColumnas + ")"));

    if (n >= 1 && n <= totalColumnas) {
        for (let i = 0; i < filas.length; i++) {
            filas[i].deleteCell(n - 1);
        }
    } else {
        alert("Número no válido");
    }
}

// ### LI EN POSICION X
// PARA QUÉ VALE: añadir / borrar / sustituir / clonar / mover el li de la posición X (Ex 5.3).
// USA: @getElementById, @querySelectorAll, @createElement, @appendChild, @insertBefore, @removeChild, @replaceChild, @cloneNode, @textContent, @Array.from
{
    const lista = document.getElementById("list");

    // AÑADIR en la posición X
    {
        const question1 = prompt("¿En qué posición quieres añadir el texto?");
        const question2 = prompt("Texto a añadir:");
        const lis = Array.from(document.querySelectorAll("#list li"));
        const nuevoLi = document.createElement("li");
        nuevoLi.textContent = question2;
        if (lis[question1 - 1]) {
            lista.insertBefore(nuevoLi, lis[question1 - 1]);
        } else {
            alert("posición no válida");
        }
    }

    // BORRAR la posición X
    {
        const question1 = prompt("¿Qué posición quieres borrar?");
        const lis = Array.from(document.querySelectorAll("#list li"));
        if (lis[question1 - 1]) {
            lista.removeChild(lis[question1 - 1]);
        } else {
            alert("posición no válida");
        }
    }

    // SUSTITUIR la posición X
    {
        const question1 = prompt("¿Qué posición sustituyes?");
        const lis = Array.from(document.querySelectorAll("#list li"));
        const nuevoLi = document.createElement("li");
        nuevoLi.textContent = prompt("Texto nuevo:");
        if (lis[question1 - 1]) lista.replaceChild(nuevoLi, lis[question1 - 1]);
    }

    // CLONAR la posición X (la copia va al final)
    {
        const question1 = prompt("¿De qué posición quieres clonar?");
        const lis = Array.from(document.querySelectorAll("#list li"));
        if (lis[question1 - 1]) lista.appendChild(lis[question1 - 1].cloneNode(true));
    }

    // MOVER la posición X al final
    {
        const question1 = prompt("¿Qué posición mueves al final?");
        const lis = Array.from(document.querySelectorAll("#list li"));
        if (lis[question1 - 1]) lista.appendChild(lis[question1 - 1]);
    }
}



/* #####################################################################################
   AÑADIR / CREAR
   ##################################################################################### */

// ### AÑADIR AL FINAL   (anadir al final)
// PARA QUÉ VALE: meter un elemento nuevo al final de una lista, tabla, div...
// USA: @getElementById, @createElement, @appendChild, @innerHTML, @textContent
{
    // Con createElement
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Nuevo";
    document.getElementById("lista").appendChild(nuevoLi);

    // Con innerHTML (más corto, pero los li de antes pierden sus eventos)
    document.getElementById("lista").innerHTML += "<li>Nuevo</li>";
}

// ### AÑADIR AL PRINCIPIO   (anadir al principio)
// PARA QUÉ VALE: meter un elemento nuevo el primero.
// USA: @getElementById, @createElement, @insertBefore, @textContent, @firstElementChild
{
    const lista = document.getElementById("lista");
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Primero";
    lista.insertBefore(nuevoLi, lista.firstElementChild);
}

// ### AÑADIR DELANTE DEL SELECCIONADO   (anadir delante del seleccionado)
// PARA QUÉ VALE: añadir delante del que tiene el radio marcado, o al final si no hay ninguno (ej3).
// USA: @getElementById, @querySelector, @querySelectorAll, @createElement, @appendChild, @insertBefore, @innerHTML, @forEach
{
    let lista = document.getElementById("lista-contactos");
    let nuevoLi = document.createElement("li");
    nuevoLi.innerHTML = "<input type='radio' name='contacto'> Nombre: Ana Telefono: 600";

    let seleccionado = null;
    document.querySelectorAll("#lista-contactos li").forEach(element => {
        if (element.querySelector("input[type='radio']").checked) seleccionado = element;
    });

    if (seleccionado) {
        lista.insertBefore(nuevoLi, seleccionado);
    } else {
        lista.appendChild(nuevoLi);
    }
}

// ### AÑADIR DETRAS   (anadir detras)
// PARA QUÉ VALE: meter un elemento justo DETRÁS de otro (no existe insertAfter).
// USA: @querySelector, @createElement, @insertBefore, @textContent, @parentNode, @nextElementSibling
{
    const referencia = document.querySelector("#lista li");
    const nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Detrás";
    // Delante del siguiente = detrás de él. Si no hay siguiente (null), va al final.
    referencia.parentNode.insertBefore(nuevoLi, referencia.nextElementSibling);
}

// ### AÑADIR LI   (anadir li)
// PARA QUÉ VALE: añadir a la lista lo escrito en un input (comprobando que no está vacío).
// USA: @getElementById, @createElement, @appendChild, @innerHTML, @trim
{
    let texto = document.getElementById("input-tarea").value;
    let lista = document.getElementById("lista-tareas");

    if (texto.trim() === "") {
        alert("Escribe algo");
    } else {
        let nuevoLi = document.createElement("li");
        nuevoLi.innerHTML = "<input type='checkbox' class='check-item'> <span>" + texto + "</span>";
        lista.appendChild(nuevoLi);
        document.getElementById("input-tarea").value = "";
    }
}

// ### AÑADIR FILA   (anadir fila)
// PARA QUÉ VALE: añadir una fila al final de una tabla.
// USA: @getElementById, @querySelector, @createElement, @appendChild, @innerHTML, @textContent
{
    const tbody = document.querySelector("#tabla tbody");
    const nombre = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    // Forma 1: innerHTML (Ex 5.6)
    tbody.innerHTML += "<tr><td>" + nombre + "</td><td>" + email + "</td><td><a href='#'>Delete</a></td></tr>";

    // Forma 2: createElement (celda a celda)
    let fila = document.createElement("tr");
    let td1 = document.createElement("td");
    td1.textContent = nombre;
    let td2 = document.createElement("td");
    td2.textContent = email;
    fila.appendChild(td1);
    fila.appendChild(td2);
    tbody.appendChild(fila);
}

// ### AÑADIR TD   (anadir td)
// PARA QUÉ VALE: añadir una celda a una fila (o una columna: una celda a cada fila).
// USA: @querySelector, @querySelectorAll, @createElement, @appendChild, @insertBefore, @textContent, @cells, @forEach
{
    const fila = document.querySelector("#tabla tbody tr");
    const td = document.createElement("td");
    td.textContent = "nueva";
    fila.appendChild(td);

    // Una columna nueva = una celda al final de CADA fila
    document.querySelectorAll("#tabla tr").forEach(f => {
        const celda = document.createElement("td");
        celda.textContent = "-";
        f.appendChild(celda);
    });

    // Celda en la posición X de una fila
    // fila.insertBefore(td, fila.cells[x - 1]);
}

// ### CREAR TABLA
// PARA QUÉ VALE: crear una tabla de N filas x M columnas con números (Ej7 / Ex 5.5).
// USA: @getElementById, @innerHTML, @parseInt, @document.write
{
    let filas = parseInt(prompt("Introduce el número de filas:"));
    let columnas = parseInt(prompt("Introduce el número de columnas:"));

    let html = "<table border>";
    let numero = 1;
    for (let i = 0; i < filas; i++) {
        html += "<tr>";
        for (let j = 0; j < columnas; j++) {
            html += "<td>" + numero + "</td>";
            numero++;
        }
        html += "</tr>";
    }
    html += "</table>";
    document.getElementById("contenedor").innerHTML = html;

    // Con document.write (Ej7):  document.write("<table border>"); ... document.write("</table>");
}

// ### AÑADIR CHECKBOX   (anadir checkbox)
// PARA QUÉ VALE: crear un checkbox (suelto, dentro de un li o dentro de una celda).
// USA: @getElementById, @createElement, @appendChild, @innerHTML, @setAttribute
{
    // Con createElement + setAttribute (ejExamen ej2)
    let td1 = document.createElement("td");
    let checkbox = document.createElement("input");
    checkbox.setAttribute("type", "checkbox");
    td1.appendChild(checkbox);

    // Con innerHTML dentro de un li (ej4)
    let nuevoLi = document.createElement("li");
    nuevoLi.innerHTML = "<input type='checkbox' class='check-item'> <span>Tarea</span>";
    document.getElementById("lista-tareas").appendChild(nuevoLi);
}

// ### AÑADIR RADIO   (anadir radio)
// PARA QUÉ VALE: crear un radio. Todos los del grupo con el MISMO name (así solo se marca uno).
// USA: @getElementById, @createElement, @appendChild, @innerHTML
{
    let nuevoLi = document.createElement("li");
    nuevoLi.innerHTML = "<input type='radio' name='contacto'> Nombre: Ana Telefono: 600111222";
    document.getElementById("lista-contactos").appendChild(nuevoLi);
}

// ### AÑADIR BOTON   (anadir boton)
// PARA QUÉ VALE: crear un botón con su evento (ej: el "+" de cada producto).
// USA: @getElementById, @addEventListener, @createElement, @appendChild, @remove, @textContent, @setAttribute, @classList, @closest
{
    const miNodoBoton = document.createElement("button");
    miNodoBoton.classList.add("btn", "btn-primary");
    miNodoBoton.textContent = "+";
    miNodoBoton.setAttribute("marcador", 1);      // atributo inventado para saber cuál es
    miNodoBoton.addEventListener("click", () => {
        alert("Has pulsado +");
    });
    document.getElementById("items").appendChild(miNodoBoton);

    // Botón X que borra su fila
    let borrar = document.createElement("button");
    borrar.textContent = "X";
    borrar.addEventListener("click", function () {
        this.closest("tr").remove();
    });
}

// ### AÑADIR IMAGEN   (anadir imagen)
// PARA QUÉ VALE: crear una imagen (foto de producto, papelera...).
// USA: @getElementById, @createElement, @appendChild, @innerHTML, @setAttribute
{
    const miNodoImagen = document.createElement("img");
    miNodoImagen.setAttribute("src", "patata.jpg");
    document.getElementById("items").appendChild(miNodoImagen);

    // Con innerHTML dentro de una celda (factura)
    // "<td><img src='x.png' width='25' height='25'></td>"
}

// ### AÑADIR ENLACE   (anadir enlace)
// PARA QUÉ VALE: crear un enlace (ej: "Delete" en cada fila).
// USA: @querySelector, @innerHTML
{
    const tbody = document.querySelector("#employeetable tbody");
    tbody.innerHTML += "<tr><td>Ana</td><td><a href='#'>Delete</a></td></tr>";
    // Después hay que volver a poner los eventos → ### EVENTOS EN ELEMENTOS NUEVOS
}

// ### AÑADIR DIV   (anadir div)
// PARA QUÉ VALE: crear una tarjeta (div con título, imagen, precio y botón) desde un array.
// USA: @getElementById, @createElement, @appendChild, @textContent, @setAttribute, @classList, @forEach
{
    const baseDeDatos = [{ id: 1, nombre: "Patata", precio: 1, imagen: "patata.jpg" }];
    const divisa = "€";

    baseDeDatos.forEach((info) => {
        const miNodo = document.createElement("div");
        miNodo.classList.add("card", "col-sm-4");

        const miNodoTitle = document.createElement("h5");
        miNodoTitle.textContent = info.nombre;

        const miNodoImagen = document.createElement("img");
        miNodoImagen.setAttribute("src", info.imagen);

        const miNodoPrecio = document.createElement("p");
        miNodoPrecio.textContent = `${info.precio}${divisa}`;

        miNodo.appendChild(miNodoImagen);
        miNodo.appendChild(miNodoTitle);
        miNodo.appendChild(miNodoPrecio);
        document.getElementById("items").appendChild(miNodo);
    });
}

// ### AÑADIR OPTION   (anadir option)
// PARA QUÉ VALE: añadir una opción a un select.
// USA: @getElementById, @createElement, @appendChild, @innerHTML, @textContent
{
    let productos = document.getElementById("producto");
    let producto = "Patata", precio = 1.5;

    // Con innerHTML (factura)
    productos.innerHTML += "<option value='" + precio + "' id='" + producto + "'>" + producto + "</option>";

    // Con createElement
    let op = document.createElement("option");
    op.value = precio;
    op.textContent = producto;
    productos.appendChild(op);
}

// ### AÑADIR TEXTO   (anadir texto)
// PARA QUÉ VALE: añadir texto a lo que ya hay (sin borrarlo).
// USA: @getElementById, @createElement, @append, @innerHTML
{
    document.getElementById("resultado").innerHTML += "<br>Otra línea";
    document.getElementById("fname").value += "texto";        // en un input
    let li = document.createElement("li");
    li.append("texto del li");
}



/* #####################################################################################
   BORRAR
   ##################################################################################### */

// ### BORRAR ELEMENTO
// PARA QUÉ VALE: quitar un elemento de la página.
// USA: @getElementById, @remove, @removeChild, @parentNode
{
    document.getElementById("borrame").remove();
    // o desde el padre:
    const el = document.getElementById("borrame");
    el.parentNode.removeChild(el);
}

// ### BORRAR PRIMERO
// PARA QUÉ VALE: borrar el primer elemento de una lista / tabla.
// USA: @getElementById, @remove, @firstElementChild
{
    const lista = document.getElementById("lista");
    if (lista.firstElementChild) lista.firstElementChild.remove();
}

// ### BORRAR ULTIMO
// PARA QUÉ VALE: borrar el último elemento de una lista / tabla.
// USA: @getElementById, @remove, @lastElementChild
{
    const lista = document.getElementById("lista");
    if (lista.lastElementChild) lista.lastElementChild.remove();
}

// ### BORRAR TODO
// PARA QUÉ VALE: vaciar una lista, tabla, select o div.
// USA: @getElementById, @querySelector, @innerHTML, @textContent
{
    document.getElementById("list").innerHTML = "";                 // lista
    document.querySelector("#tabla tbody").innerHTML = "";          // filas (la cabecera se queda)
    document.getElementById("desplegable2").innerHTML = "";         // select
    document.getElementById("carrito").textContent = "";            // también vale
}

// ### BORRAR LI
// PARA QUÉ VALE: borrar un li al pulsarlo, o con su imagen papelera (Ex 5.3).
// USA: @getElementById, @querySelectorAll, @document.images, @addEventListener, @remove, @removeChild, @parentNode, @Array.from, @forEach
{
    // Pulsando el li
    document.querySelectorAll("#lista li").forEach(element => {
        element.addEventListener("click", function () {
            this.remove();
        });
    });

    // Pulsando la papelera que tiene dentro
    Array.from(document.images).forEach(element => {
        element.addEventListener("click", function () {
            const lista = document.getElementById("list");
            lista.removeChild(this.parentNode);      // el padre de la imagen es el li
        });
    });
}

// ### BORRAR FILA
// PARA QUÉ VALE: borrar una fila de una tabla (por número o la última).
// USA: @querySelector, @querySelectorAll, @remove, @lastElementChild, @Array.from, @parseInt
{
    const filas = Array.from(document.querySelectorAll("#tabla tbody tr"));
    const n = parseInt(prompt("¿Qué fila quieres eliminar? (1-" + filas.length + ")"));
    if (n >= 1 && n <= filas.length) {
        filas[n - 1].remove();
    } else {
        alert("Número no válido");
    }
    // La última:  document.querySelector("#tabla tbody").lastElementChild.remove();
}

// ### BORRAR TD
// PARA QUÉ VALE: borrar una celda (por fila y columna, o pulsándola).
// USA: @querySelectorAll, @addEventListener, @remove, @textContent, @cells, @deleteCell, @forEach, @parseInt
{
    // Por fila y columna
    const filas = document.querySelectorAll("#tabla tr");
    const f = parseInt(prompt("Fila:"));
    const c = parseInt(prompt("Columna:"));
    if (filas[f - 1] && filas[f - 1].cells[c - 1]) {
        filas[f - 1].deleteCell(c - 1);
    } else {
        alert("No existe esa celda");
    }

    // Pulsando la celda
    document.querySelectorAll("#tabla td").forEach(td => {
        td.addEventListener("click", function () {
            this.remove();
        });
    });

    // Vaciar la celda sin borrarla:  filas[0].cells[1].textContent = "";
}

// ### BORRAR FILA CON BOTON
// PARA QUÉ VALE: cada fila tiene una X (botón, imagen o enlace) que borra SU fila.
// USA: @querySelector, @querySelectorAll, @addEventListener, @onclick, @createElement, @appendChild, @remove, @innerHTML, @textContent, @closest
{
    // Forma 1: al crear la fila, le pongo el evento a su botón
    let fila = document.createElement("tr");
    fila.innerHTML = "<td>Pepe</td>";
    let td3 = document.createElement("td");
    let borrar = document.createElement("button");
    borrar.textContent = "X";
    borrar.addEventListener("click", () => fila.remove());
    td3.appendChild(borrar);
    fila.appendChild(td3);
    document.querySelector("#tabla tbody").appendChild(fila);

    // Forma 2: función que pone el evento a TODAS las X (factura). Llamarla cada vez que añades.
    const eliminarFila = () => {
        Array.from(document.querySelectorAll("#tabla img")).forEach(element => {
            element.onclick = function () {
                let fila = element.closest("tr");
                fila.remove();
            };
        });
    };
    eliminarFila();
}

// ### BORRAR CHECKBOX
// PARA QUÉ VALE: borrar lo marcado con checkbox (el li o la fila), quitar checkboxes o desmarcar.
// USA: @getElementById, @querySelector, @querySelectorAll, @remove, @firstElementChild, @closest, @forEach, @console.log
{
    // 1) Borrar los li marcados, pero NO el primero (el de "todos") (ej4)
    let lista = document.getElementById("lista-tareas");
    document.querySelectorAll("#lista-tareas li").forEach(element => {
        let checkbox = element.querySelector("input[type='checkbox']");
        if (checkbox.checked) {
            if (lista.firstElementChild == element) {
                checkbox.checked = false;
                console.log("No puedes eliminar este elemento");
            } else {
                element.remove();
            }
        }
    });

    // 2) Borrar las filas de tabla con el checkbox marcado
    document.querySelectorAll("#tabla input[type='checkbox']:checked").forEach(checkbox => {
        checkbox.closest("tr").remove();
    });

    // 3) Quitar solo el cuadradito del checkbox (el texto se queda)
    document.querySelectorAll("#lista-tareas input[type='checkbox']").forEach(c => c.remove());

    // 4) "Borrar" = desmarcar todos
    document.querySelectorAll("input[type='checkbox']").forEach(c => c.checked = false);
}

// ### BORRAR MARCADOS
// PARA QUÉ VALE: botón que borra todos los elementos con el checkbox marcado.
// USA: @getElementById, @querySelectorAll, @addEventListener, @remove, @closest, @forEach
{
    document.getElementById("btn-borrar").addEventListener("click", () => {
        let marcados = document.querySelectorAll(".check-item:checked");
        if (marcados.length === 0) {
            alert("No hay nada marcado");
        }
        marcados.forEach(checkbox => checkbox.closest("li").remove());   // o closest("tr")
    });
}

// ### BORRAR RADIO
// PARA QUÉ VALE: borrar el li (o fila) que tiene el radio marcado.
// USA: @querySelector, @querySelectorAll, @remove, @forEach
{
    let seleccionado = null;
    document.querySelectorAll("#lista-contactos li").forEach(element => {
        if (element.querySelector("input[type='radio']").checked) seleccionado = element;
    });
    if (seleccionado) {
        seleccionado.remove();
    } else {
        alert("Selecciona un contacto");
    }
}

// ### BORRAR BOTON
// PARA QUÉ VALE: quitar un botón, o un botón que se borra a sí mismo / a su fila.
// USA: @getElementById, @querySelectorAll, @addEventListener, @remove, @disabled, @closest, @forEach
{
    document.getElementById("miBoton").remove();                 // quitar el botón

    document.getElementById("miBoton").addEventListener("click", function () {
        this.remove();                                           // se borra a sí mismo
    });

    document.querySelectorAll("#tabla button").forEach(boton => {
        boton.addEventListener("click", function () {
            this.closest("tr").remove();                         // borra su fila
        });
    });

    // Que no se pueda pulsar sin quitarlo:
    document.getElementById("miBoton").disabled = true;
    // Ocultarlo:
    document.getElementById("miBoton").style.display = "none";
}

// ### BORRAR IMAGEN
// PARA QUÉ VALE: quitar una imagen, o imagen X que borra su fila / su li.
// USA: @getElementById, @querySelectorAll, @onclick, @remove, @closest, @Array.from, @forEach
{
    document.getElementById("foto").remove();

    // Imagen X de cada fila (factura). Llamar a eliminarFila() después de añadir filas.
    const eliminarFila = () => {
        Array.from(document.querySelectorAll("#tabla img")).forEach(element => {
            element.onclick = function () {
                element.closest("tr").remove();
            };
        });
    };
    eliminarFila();
}

// ### BORRAR ENLACE
// PARA QUÉ VALE: enlace "Delete" que borra su fila (Ex 5.6).
// USA: @document.links, @addEventListener, @preventDefault, @remove, @innerHTML, @closest, @Array.from, @forEach
{
    const eliminarFila = () => {
        Array.from(document.links).forEach(element => {
            element.addEventListener("click", function (event) {
                event.preventDefault();          // que no salte al href="#"
                this.closest("tr").remove();
            });
        });
    };
    eliminarFila();
    // ¡OJO! Si la vuelves a llamar después de añadir con innerHTML +=, no pasa nada:
    // innerHTML += ya borró los eventos viejos, así que no se duplican.
}

// ### BORRAR INPUT
// PARA QUÉ VALE: vaciar lo escrito en los campos.
// USA: @getElementById
{
    document.getElementById("nombre").value = "";
    document.getElementById("email").value = "";
}

// ### BORRAR OPTION
// PARA QUÉ VALE: borrar la opción elegida de un select.
// USA: @getElementById, @remove, @selectedIndex
{
    let select = document.getElementById("desplegable1");
    if (select.selectedIndex > 0) {                      // > 0 para no borrar "Selecciona..."
        select.options[select.selectedIndex].remove();
    }
}

// ### BORRAR SELECCIONADO
// PARA QUÉ VALE: borrar lo que se ha seleccionado antes con un click (marcado con color).
// USA: @getElementById, @querySelectorAll, @addEventListener, @remove, @forEach
{
    let seleccionado = null;
    document.querySelectorAll("#tabla tbody tr").forEach(fila => {
        fila.addEventListener("click", function () {
            if (seleccionado) seleccionado.style.backgroundColor = "";
            seleccionado = this;
            this.style.backgroundColor = "yellow";
        });
    });
    document.getElementById("btnBorrar").addEventListener("click", () => {
        if (seleccionado) {
            seleccionado.remove();
            seleccionado = null;
        } else {
            alert("No hay nada seleccionado");
        }
    });
}

// ### BORRAR CONFIRMANDO
// PARA QUÉ VALE: preguntar "¿seguro?" antes de borrar.
// USA: @querySelectorAll, @addEventListener, @remove, @closest, @forEach
{
    document.querySelectorAll("#tabla button").forEach(boton => {
        boton.addEventListener("click", function () {
            if (confirm("¿Seguro que quieres borrarlo?")) {
                this.closest("tr").remove();
            }
        });
    });
}

// ### BORRAR PARRAFO
// PARA QUÉ VALE: borrar un párrafo (el primero, el X o los de una clase).
// USA: @querySelector, @querySelectorAll, @remove, @Array.from, @forEach, @parseInt
{
    document.querySelector("p").remove();                              // el primero
    const ps = Array.from(document.querySelectorAll("p"));
    const n = parseInt(prompt("¿Qué párrafo?"));
    if (ps[n - 1]) ps[n - 1].remove();                                 // el X
    document.querySelectorAll("p.clase2").forEach(p => p.remove());    // los de una clase
}

// ### BORRAR TABLA
// PARA QUÉ VALE: quitar la tabla entera.
// USA: @getElementById, @remove, @innerHTML
{
    document.getElementById("contenedor").innerHTML = "";   // si estaba dentro de un div
    // o: document.getElementById("tabla").remove();
}

// ### BORRAR DUPLICADOS
// PARA QUÉ VALE: quitar repetidos de un array, o no añadir algo que ya está (factura).
// USA: @getElementById, @querySelectorAll, @innerHTML, @Array.from, @forEach
{
    const unicos = Array.from(new Set(["C", "A", "C"]));    // ["C", "A"]

    // No añadir un producto que ya está en el select
    let producto = document.getElementById("producto2").value;
    let repetido = false;
    document.querySelectorAll("option").forEach(element => {
        if (element.id == producto) {
            alert("este producto ya existe");
            repetido = true;
        }
    });
    if (repetido == false) {
        document.getElementById("producto").innerHTML += "<option id='" + producto + "'>" + producto + "</option>";
    }
}



/* #####################################################################################
   EVENTOS
   ##################################################################################### */

// ### LISTA EVENTOS
// PARA QUÉ VALE: los eventos que hemos usado y cuándo salta cada uno.
// USA: @addEventListener, @onclick
/*
   click      → al pulsar                      change    → al cambiar (select, o input al salir)
   input      → cada vez que se escribe        blur      → al salir del campo
   focus      → al entrar en el campo          keydown   → al apretar una tecla
   keyup      → al soltar una tecla            mouseover → al entrar el ratón
   mouseout   → al salir el ratón              mousedown → al apretar el botón del ratón
   mouseup    → al soltar el botón del ratón   mousemove → al mover el ratón encima
   submit     → al enviar un formulario        reset     → al resetear un formulario
   select     → al seleccionar texto           load      → cuando carga la página

   Poner un evento:
     el.addEventListener("click", () => { ... });   ← el normal
     el.onclick = function () { ... };              ← solo uno (si lo repites, sustituye)
     <img onclick="mostrar()">                      ← en el HTML (factura)
*/

// ### THIS
// PARA QUÉ VALE: usar el elemento que ha lanzado el evento.
// USA: @getElementById, @querySelectorAll, @addEventListener, @forEach, @toUpperCase
{
    // Con function: this = el elemento
    document.getElementById("fname").addEventListener("blur", function () {
        this.value = this.value.toUpperCase();
    });

    // Con flecha: this NO vale → uso la variable
    let boton = document.getElementById("miBoton");
    boton.addEventListener("click", () => {
        boton.style.color = "red";
    });

    // En un forEach cada uno tiene su variable (element)
    document.querySelectorAll("button").forEach(element => {
        element.addEventListener("click", () => {
            element.style.color = "red";
        });
    });
}

// ### EVENTO A VARIOS
// PARA QUÉ VALE: poner el mismo evento a muchos elementos (todos los enlaces, imágenes, botones...).
// USA: @querySelectorAll, @document.links, @addEventListener, @preventDefault, @Array.from, @forEach, @console.log
{
    Array.from(document.links).forEach(element => {
        element.addEventListener("click", (event) => {
            event.preventDefault();
            console.log(element.href);
        });
    });

    document.querySelectorAll(".check-item").forEach(element => {
        element.addEventListener("change", () => console.log(element.checked));
    });
}

// ### EVENTOS EN ELEMENTOS NUEVOS
// PARA QUÉ VALE: que funcionen los eventos en filas / li que se añaden DESPUÉS.
// USA: @getElementById, @querySelector, @querySelectorAll, @addEventListener, @onclick, @createElement, @appendChild, @remove, @innerHTML, @textContent
{
    // PROBLEMA: los eventos que pongo al cargar no los tienen los elementos nuevos.
    // Y con innerHTML += los viejos también pierden los suyos.

    // SOLUCIÓN 1: poner el evento al crear el elemento
    let nuevoLi = document.createElement("li");
    nuevoLi.textContent = "Nuevo";
    nuevoLi.addEventListener("click", function () {
        this.remove();
    });
    document.getElementById("lista").appendChild(nuevoLi);

    // SOLUCIÓN 2: una función que pone los eventos a TODOS y la llamo después de añadir
    //             (eliminarFila() de la factura y del Ex 5.6)
    const eliminarFila = () => {
        Array.from(document.querySelectorAll("#tabla img")).forEach(element => {
            element.onclick = function () {        // onclick: no se duplica aunque la llame mil veces
                element.closest("tr").remove();
            };
        });
    };
    eliminarFila();
    document.querySelector("#tabla tbody").innerHTML += "<tr><td>Nuevo</td><td><img src='x.png'></td></tr>";
    eliminarFila();        // ← otra vez después de añadir
}

// ### TECLADO
// PARA QUÉ VALE: hacer algo al apretar (keydown) o soltar (keyup) una tecla (ej11).
// USA: @getElementById, @addEventListener
{
    document.getElementById("fname").addEventListener("keydown", function () {
        this.style.background = "yellow";
    });
    document.getElementById("fname").addEventListener("keyup", function () {
        this.style.background = "blue";
    });
}

// ### RATON
// PARA QUÉ VALE: eventos de ratón: pasar por encima, salir, apretar, soltar, mover (ej12-16).
// USA: @getElementById, @addEventListener, @innerHTML
{
    // Pasar por encima y salir
    document.getElementById("fname3").addEventListener("mouseover", function () {
        this.style.color = "blue";
    });
    document.getElementById("fname3").addEventListener("mouseout", function () {
        this.style.color = "black";
    });

    // Apretar y soltar
    document.getElementById("fname3").addEventListener("mousedown", function () {
        this.style.color = "blue";
    });
    document.getElementById("fname3").addEventListener("mouseup", function () {
        this.style.color = "black";
    });

    // Contar cuánto se mueve el ratón por una caja
    let moverRaton = 0;
    document.getElementById("coordiv").addEventListener("mousemove", () => {
        moverRaton++;
        document.getElementById("demo").innerHTML = "Moviendo el raton por la caja : " + moverRaton;
    });
    document.getElementById("coordiv").addEventListener("mouseout", () => {
        moverRaton = 0;
        document.getElementById("demo").innerHTML = "";
    });
}

// ### FOCUS BLUR
// PARA QUÉ VALE: cambiar algo al entrar (focus) y salir (blur) de un campo (ej4).
// USA: @getElementById, @addEventListener
{
    document.getElementById("fname").addEventListener("focus", function () {
        this.style.background = "yellow";
    });
    document.getElementById("fname").addEventListener("blur", function () {
        this.style.background = "white";
    });
}

// ### MAYUSCULAS
// PARA QUÉ VALE: pasar lo escrito a mayúsculas (al salir, al cambiar o mientras escribe).
// USA: @getElementById, @addEventListener, @toUpperCase
{
    // Al salir del campo (ej1)
    document.getElementById("fname").addEventListener("blur", function () {
        this.value = this.value.toUpperCase();
    });
    // Al cambiar y salir (ej2)
    document.getElementById("fname").addEventListener("change", function () {
        this.value = this.value.toUpperCase();
    });
    // Mientras escribe (ej9)
    document.getElementById("formulario").addEventListener("input", function () {
        document.getElementById("fname").value = document.getElementById("fname").value.toUpperCase();
    });
}

// ### COPIAR INPUT
// PARA QUÉ VALE: copiar lo de un input a otro mientras se escribe (ej10 y ej11).
// USA: @getElementById, @addEventListener, @toUpperCase
{
    // Copiar sustituyendo (ej10)
    document.getElementById("formulario").addEventListener("input", function () {
        document.getElementById("fname").value = document.getElementById("fname2").value.toUpperCase();
    });

    // Ir acumulando en el otro y vaciar el de origen (ej11)
    document.getElementById("formulario").addEventListener("input", function () {
        document.getElementById("fname").value += document.getElementById("fname2").value.toUpperCase();
        document.getElementById("fname2").value = "";
    });
}

// ### TEXTO SELECCIONADO
// PARA QUÉ VALE: saber qué texto ha seleccionado el usuario con el ratón (ej5).
// USA: @getElementById, @addEventListener, @selectionStart, @substring, @console.log
{
    document.getElementById("miTextarea").addEventListener("select", function () {
        const inicio = this.selectionStart;
        const fin = this.selectionEnd;
        const textoSeleccionado = this.value.substring(inicio, fin);
        console.log("Texto seleccionado:", textoSeleccionado);
        console.log(`Posición: desde el carácter ${inicio} hasta el ${fin}`);
    });
}

// ### SUBMIT RESET
// PARA QUÉ VALE: preguntar antes de enviar o resetear un formulario (ej6).
// USA: @getElementById, @addEventListener, @preventDefault
{
    document.getElementById("formulario").addEventListener("submit", function (event) {
        let sumbitConfirm = confirm("Quieres enviar el formulario ?");
        if (!sumbitConfirm) {
            event.preventDefault();
        }
    });
    document.getElementById("formulario").addEventListener("reset", function (event) {
        let resetConfirm = confirm("Quieres Resetear el formulario ?");
        if (!resetConfirm) {
            event.preventDefault();
        }
    });
}

// ### ENLACES
// PARA QUÉ VALE: información de los enlaces de la página (Ex 5.1).
// USA: @getElementById, @querySelectorAll, @document.links, @innerHTML, @Array.from, @filter
{
    let enlaces = Array.from(document.links);
    let info = "Número de enlaces: " + enlaces.length + "<br>";
    info += "Penúltimo enlace: " + enlaces[enlaces.length - 2].href + "<br>";
    info += "Enlaces a http://prueba: " + enlaces.filter(e => e.href === "http://prueba/").length + "<br>";

    let tercerP = document.querySelectorAll("p")[2];
    info += "Enlaces del tercer párrafo: " + tercerP.querySelectorAll("a").length;

    document.getElementById("informacion").innerHTML = info;
}

// ### LEER MAS
// PARA QUÉ VALE: enlace "Leer más / Leer menos" que muestra el texto oculto (Ex 5.2).
// USA: @querySelector, @document.links, @addEventListener, @preventDefault, @innerHTML, @className, @previousElementSibling, @Array.from, @forEach
{
    Array.from(document.links).forEach(element => {
        element.addEventListener("click", (event) => {
            event.preventDefault();
            let span = element.previousElementSibling.querySelector("span");
            if (span.className === "hidden") {
                span.className = "visible";
                element.innerHTML = "Llegir menys";
            } else {
                span.className = "hidden";
                element.innerHTML = "Llegir més";
            }
        });
    });
}



/* #####################################################################################
   FORMULARIOS
   ##################################################################################### */

// ### LEER INPUT
// PARA QUÉ VALE: leer lo que ha escrito el usuario.
// USA: @getElementById
{
    let nombre = document.getElementById("input-nombre").value;          // texto
    let telefono = document.getElementById("input-telefono").value;
    let unidades = Number(document.getElementById("unidades").value);    // número
}

// ### VALIDAR CAMPOS
// PARA QUÉ VALE: comprobar campos vacíos o que no son número.
// USA: @getElementById, @includes, @parseInt, @isNaN
{
    const nombre = document.getElementById("nombre");
    const email = document.getElementById("email");

    if (nombre.value === "" || email.value === "") {
        alert("Rellena todos los campos");
    }

    // Número (factura: borde rojo si no lo es)
    let unidades = Number(document.getElementById("unidades").value);
    if (isNaN(unidades)) {
        document.getElementById("unidades").style.borderColor = "red";
    } else {
        document.getElementById("unidades").style.borderColor = "black";
    }

    // Pedir con prompt hasta que sea válido (Ej5 / Ej8)
    let num1;
    do {
        num1 = parseInt(prompt("Introduce un número menor a 50:"));
    } while (num1 >= 50);

    // Email: que tenga @
    if (!email.value.includes("@")) alert("Email no válido");
}

// ### LIMPIAR INPUT
// PARA QUÉ VALE: dejar los campos vacíos después de añadir.
// USA: @getElementById
{
    document.getElementById("input-nombre").value = "";
    document.getElementById("input-telefono").value = "";
}

// ### CHECKBOX
// PARA QUÉ VALE: saber si un checkbox está marcado, marcarlo o desmarcarlo.
// USA: @querySelector, @console.log
{
    let checkbox = document.querySelector("input[type='checkbox']");
    if (checkbox.checked) {
        console.log("Está marcado");
    }
    checkbox.checked = true;      // marcar
    checkbox.checked = false;     // desmarcar
}

// ### MARCAR TODOS
// PARA QUÉ VALE: un checkbox "todos" que marca o desmarca todos los demás (ej4).
// USA: @getElementById, @querySelectorAll, @addEventListener, @Array.from, @forEach, @every
{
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

    // Que el "todos" se desmarque si quitas uno (y se marque si están todos)
    document.querySelectorAll(".check-item").forEach(element => {
        element.addEventListener("change", () => {
            let items = Array.from(document.querySelectorAll(".check-item"));
            document.getElementById("check-todos").checked = items.every(c => c.checked);
        });
    });
}

// ### HABILITAR BOTON SI HAY MARCADOS
// PARA QUÉ VALE: que el botón Borrar solo se pueda pulsar si hay algún checkbox marcado (ej3 lista).
// USA: @getElementById, @querySelectorAll, @addEventListener, @disabled, @Array.from, @some
{
    const borrar = document.getElementById("borrar");
    const lista = document.getElementById("lista");

    // "change" en la lista salta cuando cambia CUALQUIER checkbox de dentro (también los nuevos)
    lista.addEventListener("change", () => {
        const a = Array.from(document.querySelectorAll('input[type="checkbox"]'));
        borrar.disabled = !a.some(element => element.checked);   // ninguno marcado → deshabilitado
    });
}

// ### DESMARCAR CHECKBOX
// PARA QUÉ VALE: quitar la marca a uno o a todos.
// USA: @getElementById, @querySelectorAll, @forEach
{
    document.getElementById("check-todos").checked = false;
    document.querySelectorAll("input[type='checkbox']").forEach(element => element.checked = false);
}

// ### CONTAR MARCADOS
// PARA QUÉ VALE: cuántos checkboxes hay marcados.
// USA: @getElementById, @querySelectorAll, @textContent
{
    let marcados = document.querySelectorAll(".check-item:checked").length;
    let total = document.querySelectorAll(".check-item").length;
    document.getElementById("resultado").textContent = marcados + " de " + total;
}

// ### RADIO
// PARA QUÉ VALE: saber qué li tiene el radio marcado (ej3 del examen).
// USA: @querySelector, @querySelectorAll, @forEach
{
    let seleccionado = null;
    document.querySelectorAll("#lista-contactos li").forEach(element => {
        let radio = element.querySelector("input[type='radio']");
        if (radio.checked) {
            seleccionado = element;
        }
    });
    if (seleccionado == null) alert("Selecciona uno");
}

// ### SELECT
// PARA QUÉ VALE: leer la opción elegida de un select y saber cuándo cambia.
// USA: @getElementById, @querySelectorAll, @addEventListener, @textContent, @selectedIndex, @firstElementChild, @forEach
{
    let select = document.getElementById("producto");

    select.value;                                          // value de la elegida
    select.options[select.selectedIndex].textContent;      // texto de la elegida
    select.selectedIndex;                                  // posición de la elegida

    // Al cambiar (ej3 eventos)
    select.addEventListener("change", function () {
        alert("Tu navegador preferido es: " + this.value);
    });

    // Buscar la elegida recorriendo (factura)
    document.querySelectorAll("option").forEach(element => {
        if (element.selected) {
            document.getElementById("precio").value = element.value;
        }
    });

    // ¿Está elegida la primera ("Seleccione un producto...")?
    if (select.firstElementChild.selected) alert("Elige un producto");
}

// ### COPIAR OPTION
// PARA QUÉ VALE: copiar la opción elegida de un select a otro (ejExamen ej1).
// USA: @getElementById, @querySelectorAll, @appendChild, @cloneNode, @innerHTML, @textContent, @selectedIndex, @forEach
{
    let desplegable1 = document.getElementById("desplegable1");
    let desplegable2 = document.getElementById("desplegable2");

    desplegable1.querySelectorAll("option").forEach(element => {
        if (element.selected && element.value !== "") {
            desplegable2.innerHTML += "<option value='" + element.value + "'>" + element.textContent + "</option>";
        }
    });
    // o: desplegable2.appendChild(desplegable1.options[desplegable1.selectedIndex].cloneNode(true));
}

// ### MOVER OPTION
// PARA QUÉ VALE: pasar la opción elegida de un select a otro (desaparece del primero).
// USA: @getElementById, @appendChild, @selectedIndex
{
    let desplegable1 = document.getElementById("desplegable1");
    let desplegable2 = document.getElementById("desplegable2");
    if (desplegable1.selectedIndex > 0) {
        desplegable2.appendChild(desplegable1.options[desplegable1.selectedIndex]);
    }
}

// ### SELECCIONAR OPTION
// PARA QUÉ VALE: dejar elegida una opción por código.
// USA: @getElementById, @querySelectorAll, @textContent, @selectedIndex, @forEach
{
    let select = document.getElementById("producto");
    select.value = "1.5";                 // por value
    select.selectedIndex = 0;             // por posición
    document.querySelectorAll("#producto option").forEach(element => {
        if (element.textContent === "Patata") element.selected = true;   // por texto
    });
}



/* #####################################################################################
   CAMBIAR ESTILO / TEXTO
   ##################################################################################### */

// ### CAMBIAR TEXTO
// PARA QUÉ VALE: cambiar el texto de un elemento o de un botón.
// USA: @getElementById, @innerHTML, @textContent, @innerText
{
    document.getElementById("demo").innerHTML = "Nuevo texto";
    document.getElementById("demo").textContent = "Nuevo texto";
    document.getElementById("firstDiv").innerText = 7;
}

// ### CAMBIAR COLOR
// PARA QUÉ VALE: cambiar color de letra, de fondo o del borde.
// USA: @getElementById
{
    let el = document.getElementById("fname");
    el.style.color = "blue";
    el.style.background = "yellow";
    el.style.backgroundColor = "yellow";
    el.style.borderColor = "red";
}

// ### CAMBIAR TAMANO   (cambiar tamaño)
// PARA QUÉ VALE: agrandar o encoger una imagen al pasar el ratón (ej15).
// USA: @getElementById, @addEventListener
{
    document.getElementById("fname3").addEventListener("mouseover", function () {
        this.style.width = "750px";
    });
    document.getElementById("fname3").addEventListener("mouseout", function () {
        this.style.width = "500px";
    });
}

// ### CAMBIAR IMAGEN
// PARA QUÉ VALE: cambiar la foto de una imagen.
// USA: @getElementById, @setAttribute
{
    document.getElementById("foto").setAttribute("src", "otra.jpg");
    document.getElementById("foto").src = "otra.jpg";
}

// ### MOSTRAR OCULTAR
// PARA QUÉ VALE: que algo aparezca y desaparezca (alta de artículo de la factura, leer más).
// USA: @getElementById, @querySelector, @className
{
    // Con style.display (factura)
    function mostrar() {
        var e = document.getElementById("alta");
        if (e.style.display == "block") {
            e.style.display = "none";
        } else {
            e.style.display = "block";
        }
    }

    // Con className (Ex 5.2)   CSS: .hidden { display: none; }  .visible { display: inline; }
    let span = document.querySelector("span");
    if (span.className === "hidden") {
        span.className = "visible";
    } else {
        span.className = "hidden";
    }
}

// ### CLASES CSS
// PARA QUÉ VALE: poner clases CSS a un elemento.
// USA: @createElement, @className, @classList
{
    const miNodo = document.createElement("div");
    miNodo.classList.add("card", "col-sm-4");       // añade (deja las que tenía)
    miNodo.className = "card";                      // sustituye todas
}

// ### DESHABILITAR
// PARA QUÉ VALE: que un botón no se pueda pulsar hasta que toque (Ex 5.5).
// USA: @getElementById, @disabled
{
    document.getElementById("EliminarFila").disabled = true;    // deshabilitado
    document.getElementById("EliminarFila").disabled = false;   // habilitado
}

// ### SELECCIONAR FILA
// PARA QUÉ VALE: al pulsar una fila se pinta, y se despinta la que estaba antes.
// USA: @querySelectorAll, @addEventListener, @forEach
{
    let seleccionada = null;
    document.querySelectorAll("#tabla tbody tr").forEach(fila => {
        fila.addEventListener("click", function () {
            if (seleccionada) seleccionada.style.backgroundColor = "";
            this.style.backgroundColor = "yellow";
            seleccionada = this;
        });
    });
}

// ### CLICK EN CELDA
// PARA QUÉ VALE: al pulsar una celda se pinta y dice su fila y columna.
// USA: @querySelectorAll, @addEventListener, @parentNode, @children, @Array.from, @forEach, @indexOf, @console.log
{
    let celdaSeleccionada = null;
    document.querySelectorAll("#tabla td").forEach(td => {
        td.addEventListener("click", function () {
            if (celdaSeleccionada) celdaSeleccionada.style.backgroundColor = "";
            this.style.backgroundColor = "lightblue";
            celdaSeleccionada = this;

            let fila = this.parentNode;
            let numFila = Array.from(fila.parentNode.children).indexOf(fila) + 1;
            let numCol = Array.from(fila.children).indexOf(this) + 1;
            console.log("Fila", numFila, "Columna", numCol);
        });
    });
}



/* #####################################################################################
   MOVERSE POR EL DOM
   ##################################################################################### */

// ### NAVEGAR DOM
// PARA QUÉ VALE: llegar al padre, a los hijos o a los hermanos de un elemento.
// USA: @getElementById, @textContent, @parentNode, @children, @firstElementChild, @lastElementChild, @nextElementSibling, @previousElementSibling, @closest, @Array.from
{
    let el = document.getElementById("div1");

    el.parentNode;                 // el padre
    el.children;                   // los hijos (Array.from para forEach)
    el.children[2];                // el tercer hijo
    el.firstElementChild;          // el primer hijo
    el.lastElementChild;           // el último hijo
    el.nextElementSibling;         // el hermano de abajo
    el.previousElementSibling;     // el hermano de arriba
    el.closest("table");           // sube hasta la tabla

    // Desde un botón, coger el texto de los hermanos de antes (carrito de verduras)
    // let producto = this.previousElementSibling.previousElementSibling.textContent;

    // tbody desde la tabla (factura)
    let tbody = document.getElementById("tabla").firstElementChild.nextElementSibling;
}

// ### RECORRER PARRAFOS
// PARA QUÉ VALE: un botón que va pasando de párrafo hacia abajo y al llegar al final sube (prueba1).
// USA: @getElementById, @addEventListener, @innerHTML, @firstElementChild, @lastElementChild, @nextElementSibling, @previousElementSibling, @console.log
{
    let boton = document.getElementById("boton1");
    let div1 = document.getElementById("div1");
    let parrafo = div1.firstElementChild;
    let parrafoFinal = div1.lastElementChild;
    let direccion = "abajo";

    console.log(parrafo.innerHTML);
    boton.addEventListener("click", () => {
        if (direccion === "abajo") {
            parrafo = parrafo.nextElementSibling;
            console.log(parrafo.innerHTML);
            if (parrafo === parrafoFinal) {
                direccion = "arriba";
            }
        } else {
            parrafo = parrafo.previousElementSibling;
            console.log(parrafo.innerHTML);
            if (parrafo === div1.firstElementChild) {
                direccion = "abajo";
            }
        }
    });
}

// ### LEER CELDA
// PARA QUÉ VALE: leer o cambiar el contenido de una celda.
// USA: @querySelectorAll, @textContent, @children, @firstElementChild, @cells
{
    const filas = document.querySelectorAll("#tabla tr");
    filas[1].cells[2].textContent;            // fila 2, columna 3
    filas[1].children[2].textContent;         // lo mismo
    filas[1].cells[2].textContent = "X";      // cambiar
    filas[1].firstElementChild.textContent;   // primera celda de la fila
}

// ### BUSCAR EN TABLA
// PARA QUÉ VALE: si el producto ya está en la tabla le sumo, si no añado fila (factura).
// USA: @querySelector, @querySelectorAll, @innerHTML, @textContent, @children, @firstElementChild, @forEach
{
    let tbody = document.querySelector("#tabla tbody");
    let producto = "Patata", precio = 1.5, unidades = 2;
    let encontrado = false;

    tbody.querySelectorAll("tr").forEach(fila => {
        if (fila.firstElementChild.textContent == producto) {
            encontrado = true;
            fila.children[2].textContent = Number(fila.children[2].textContent) + unidades;
            fila.children[3].textContent = Number(fila.children[3].textContent) + precio * unidades;
        }
    });

    if (encontrado == false) {
        tbody.innerHTML += "<tr><td>" + producto + "</td><td>" + precio + "</td><td>" + unidades +
            "</td><td>" + precio * unidades + "</td></tr>";
    }
}



/* #####################################################################################
   JAVASCRIPT BÁSICO (bucles, textos, números)
   ##################################################################################### */

// ### BUCLES
// PARA QUÉ VALE: for, while, do...while, for...of y switch.
// USA: @parseInt, @console.log
{
    for (let i = 1; i <= 10; i++) { console.log(i); }

    let i = 0;
    while (i < 10) { i++; }

    let num1;
    do {
        num1 = parseInt(prompt("Número menor a 50:"));
    } while (num1 >= 50);

    for (let elemento of [1, 2, 3]) { console.log(elemento); }

    let dia;
    switch (new Date().getDay()) {
        case 0: dia = "Domingo"; break;
        case 1: dia = "Lunes"; break;
        default: dia = "Otro día";
    }

    // Salir de un bucle antes: break
}

// ### ALERT PROMPT CONFIRM
// PARA QUÉ VALE: mostrar mensajes, pedir datos y preguntar sí / no.
// USA: @parseInt, @document.write, @console.log
{
    alert("Mensaje");
    let texto = prompt("Escribe algo:");
    let numero = parseInt(prompt("Un número:"));
    let ok = confirm("¿Seguro?");
    document.write("En la página<br>");
    console.log("En la consola");
}

// ### STRINGS
// PARA QUÉ VALE: lo que hemos usado con textos.
// USA: @includes, @indexOf, @join, @split, @toUpperCase, @trim, @substring, @slice, @search
{
    let s = "Hola Mundo";
    s.length;                     // 10
    s.toUpperCase();              // "HOLA MUNDO"
    s.trim();                     // sin espacios a los lados
    s.split(" ");                 // ["Hola", "Mundo"]
    s.split("").join("-");        // "H-o-l-a- -M-u-n-d-o"
    s.includes("Mundo");          // true
    s.indexOf("o");               // 1
    s.search("M");                // 5
    s.substring(0, 4);            // "Hola"
    s.slice(1);                   // "ola Mundo"
    s[0];                         // "H"
    `Hola ${s}`;                  // plantilla con comillas invertidas
}

// ### CONTAR VOCALES
// PARA QUÉ VALE: contar las vocales de un texto (strings 3.3).
// USA: @forEach, @includes, @split, @toUpperCase, @document.write
{
    const cadena = prompt("Introduce una cadena de texto:");
    const vocals = ["A", "E", "I", "O", "U"];
    let contador = 0;
    cadena.toUpperCase().split("").forEach((element) => {
        if (vocals.includes(element)) contador++;
    });
    document.write("Número de Vocales: " + contador + ".");
}

// ### TEXTO ENTRE PARENTESIS
// PARA QUÉ VALE: sacar lo que hay entre ( y ) (strings 3.4).
// USA: @indexOf, @substring, @document.write
{
    const cadena = prompt("Introduce un Texto que contenga paréntesis:");
    let posicionParentesis1 = cadena.indexOf("(");
    let posicionParentesis2 = cadena.indexOf(")");
    document.write(cadena.substring(posicionParentesis1 + 1, posicionParentesis2));
}

// ### PRIMERA VOCAL
// PARA QUÉ VALE: posición de la primera vocal de un texto (strings 3.5).
// USA: @forEach, @find, @push, @sort, @search, @document.write
{
    const textomin = prompt("Introduce un texto");
    const vocales = ["a", "e", "i", "o", "u"];
    const posicionVocales = [];
    vocales.forEach((element) => { posicionVocales.push(textomin.search(element) + 1); });
    document.write("La primera vocal está en la posición " +
        posicionVocales.sort((a, b) => a - b).find((valor) => valor > 0));
}

// ### SEPARAR LETRAS
// PARA QUÉ VALE: poner un guion entre cada letra (strings 3.2).
// USA: @join, @split, @document.write
{
    const cadena = prompt("Introduce una cadena de texto:");
    document.write(cadena.split("").join("-"));
}

// ### NUMEROS
// PARA QUÉ VALE: convertir y redondear números.
// USA: @parseInt, @isNaN, @toFixed, @Math.max
{
    Number("12.5");          // 12.5
    parseInt("12.5");        // 12
    parseFloat("1.5€");      // 1.5
    isNaN("hola");           // true (no es número)
    (3.14159).toFixed(2);    // "3.14"
    Math.floor(2.9);         // 2
    Math.max(3, 8);          // 8
    10 % 3;                  // 1 (resto) → par si n % 2 == 0
}

// ### PAR IMPAR MULTIPLOS
// PARA QUÉ VALE: saber si es par o múltiplo de algo (Ej2 / Ej6).
// USA: @document.write, @console.log
{
    let num1 = 12;
    if (num1 % 2 == 0) console.log("El numero es par");
    else console.log("El numero es impar");

    for (let i = 1; i <= 500; i++) {
        document.write(i);
        if (i % 4 == 0) document.write("(Multiplo de 4)");
        if (i % 9 == 0) document.write("(Multiplo de 9)");
        document.write("<br>");
    }
}

// ### PRIMO
// PARA QUÉ VALE: saber si un número es primo (Ej2 / Ex 5.5).
{
    function esPrimo(n) {
        if (n < 2) {
            return false;
        }
        for (let d = 2; d * d <= n; d++) {
            if (n % d === 0) {
                return false;
            }
        }
        return true;
    }
}

// ### FACTORIAL
// PARA QUÉ VALE: factorial de un número (Ej1).
// USA: @parseInt, @console.log
{
    let num1 = parseInt(prompt("Introdueix un nombre sencer:"));
    let factorial = 1;
    for (let i = 1; i <= num1; i++) {
        factorial = factorial * i;
    }
    console.log(factorial);
}

// ### FIBONACCI
// PARA QUÉ VALE: serie de Fibonacci hasta un límite (Ej8).
// USA: @parseInt, @document.write
{
    let limite;
    do {
        limite = parseInt(prompt("Introduce un número entre 1 y 100:"));
    } while (limite < 1 || limite > 100);

    let anterior = 0;
    let actual = 1;
    let serie = anterior + " " + actual;
    let siguiente = anterior + actual;
    while (siguiente <= limite) {
        serie += " " + siguiente;
        anterior = actual;
        actual = siguiente;
        siguiente = anterior + actual;
    }
    document.write(serie);
}

// ### PIEDRA PAPEL TIJERA
// PARA QUÉ VALE: juego contra el ordenador con número aleatorio (Ej9).
// USA: @parseInt, @Math.random, @console.log
{
    let jugador = parseInt(prompt("1. Piedra\n2. Papel\n3. Tijera\n\nElige una opción:"));
    let pc = Math.floor(Math.random() * 3) + 1;
    let nombres = ["", "Piedra", "Papel", "Tijera"];
    console.log("Tu eliges: " + nombres[jugador]);
    console.log("La PC elige: " + nombres[pc]);

    if (jugador === pc) {
        console.log("¡Empate!");
    } else if ((jugador === 1 && pc === 3) || (jugador === 2 && pc === 1) || (jugador === 3 && pc === 2)) {
        console.log("¡Has ganado!");
    } else {
        console.log("Has perdido.");
    }
}

// ### COMPARAR NUMEROS
// PARA QUÉ VALE: generar dos números aleatorios y mostrar el mayor (Ex 5.4).
// USA: @getElementById, @addEventListener, @innerText, @parseInt, @Math.random, @Math.max
{
    document.getElementById("generate").addEventListener("click", () => {
        const num1 = parseInt(Math.random() * 9);
        const num2 = parseInt(Math.random() * 9);
        document.getElementById("firstDiv").innerText = num1;
        document.getElementById("secondDiv").innerText = num2;
    });
    document.getElementById("compare").addEventListener("click", () => {
        const div1 = parseInt(document.getElementById("firstDiv").innerText);
        const div2 = parseInt(document.getElementById("secondDiv").innerText);
        document.getElementById("thirdDiv").innerText = Math.max(div1, div2);
    });
}

// ### DIBUJOS CON NUMEROS
// PARA QUÉ VALE: escribir triángulos de números con dos for (Ej3 / Ej4 / Ej5).
// USA: @document.write
{
    for (let i = 1; i <= 5; i++) {
        for (let j = 1; j <= i; j++) {
            document.write(j);          // 1 / 12 / 123 ...   (con i en vez de j: 1 / 22 / 333)
        }
        document.write("<br>");
    }
}



/* #####################################################################################
   FECHAS Y TIEMPO
   ##################################################################################### */

// ### FECHAS
// PARA QUÉ VALE: sacar día, mes, año, hora de una fecha.
{
    var fecha = new Date();          // ahora
    fecha.getDate();                 // día del mes (1-31)
    fecha.getDay();                  // día de la semana (0 = domingo ... 6 = sábado)
    fecha.getMonth();                // mes (0 = enero ... 11) → +1 para mostrar
    fecha.getFullYear();             // año
    fecha.getHours(); fecha.getMinutes(); fecha.getSeconds();
    fecha.getTime();                 // milisegundos desde 1970

    var otra = new Date(2025, 0, 31);   // 31 de enero de 2025 (mes - 1)
}

// ### NOMBRE DIA MES
// PARA QUÉ VALE: el nombre del día y del mes en castellano (dates 3.1).
// USA: @document.write
{
    var fecha = new Date();
    // Con array (más corto que el switch)
    const dias = ["Domingo", "Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado"];
    const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto",
        "Septiembre", "Octubre", "Noviembre", "Diciembre"];
    document.write("Hoy es " + dias[fecha.getDay()] + ", " + fecha.getDate() + " de " +
        meses[fecha.getMonth()] + " de " + fecha.getFullYear());

    // Con switch (como en la solución)
    var dia;
    switch (fecha.getDay()) {
        case 0: dia = "Domingo"; break;
        case 1: dia = "Lunes"; break;
        case 2: dia = "Martes"; break;
        case 3: dia = "Miercoles"; break;
        case 4: dia = "Jueves"; break;
        case 5: dia = "Viernes"; break;
        case 6: dia = "Sabado"; break;
    }
}

// ### FORMATO FECHA
// PARA QUÉ VALE: escribir la fecha como dd/mm/aaaa con ceros (dates 3.4).
// USA: @document.write
{
    var fecha = new Date();
    let dd = fecha.getDate() < 10 ? "0" + fecha.getDate() : fecha.getDate();
    let mm = fecha.getMonth() < 9 ? "0" + (fecha.getMonth() + 1) : fecha.getMonth() + 1;
    document.write(dd + "/" + mm + "/" + fecha.getFullYear());
}

// ### SUMAR DIAS
// PARA QUÉ VALE: fecha dentro de 30, 60 y 90 días (dates 3.4).
// USA: @document.write
{
    var fecha = new Date();
    var plazo = 30;
    for (let i = 0; i < 3; i++) {
        fecha.setDate(fecha.getDate() + plazo);
        document.write("Fecha a " + plazo * (i + 1) + " días: " +
            fecha.getDate() + "/" + (fecha.getMonth() + 1) + "/" + fecha.getFullYear() + "<br>");
    }
}

// ### DIFERENCIA FECHAS
// PARA QUÉ VALE: cuánto ha tardado el usuario en hacer algo (dates 3.2).
// USA: @toFixed, @document.write
{
    var tiempo1 = new Date().getTime();
    var nombre = prompt("Introduce el Nombre:");
    var tiempo2 = new Date().getTime();
    var total = ((tiempo2 - tiempo1) / 1000).toFixed(1);
    document.write("Ha tardado " + total + " segundos.");
}

// ### RELOJ
// PARA QUÉ VALE: un reloj que se actualiza cada segundo (dates 3.5).
// USA: @getElementById, @innerHTML, @setTimeout
{
    var reloj = 0;
    function actualiza() {
        let ahora = new Date();
        let ahoraHora = ahora.getHours() < 10 ? "0" + ahora.getHours() : ahora.getHours();
        let ahoraMinuto = ahora.getMinutes() < 10 ? "0" + ahora.getMinutes() : ahora.getMinutes();
        let ahoraSegundo = ahora.getSeconds() < 10 ? "0" + ahora.getSeconds() : ahora.getSeconds();
        document.getElementById("capa0").innerHTML = ahoraHora + ":" + ahoraMinuto + ":" + ahoraSegundo;
        reloj = setTimeout(actualiza, 1000);     // se vuelve a llamar dentro de 1 segundo
    }
    actualiza();
}

// ### CUENTA ATRAS
// PARA QUÉ VALE: cuenta atrás de X segundos con setTimeout (dates 3.5).
// USA: @getElementById, @innerHTML, @parseInt, @isNaN, @setTimeout
{
    let segundos = parseInt(prompt("Introduzca los segundos de la cuenta atras"));
    let temporizador;
    function actualizaCuentaAtras() {
        document.getElementById("capa1").innerHTML = segundos;
        segundos--;
        if (segundos < 0) {
            clearTimeout(temporizador);
            document.getElementById("capa1").innerHTML = "TIEMPO AGOTADO";
            return 0;
        }
        temporizador = setTimeout(actualizaCuentaAtras, 1000);
    }
    if (!isNaN(segundos)) {
        actualizaCuentaAtras();
    } else {
        alert("No has introducido un valor válido");
    }
}



/* #####################################################################################
   ARRAYS Y PROGRAMACIÓN FUNCIONAL
   ##################################################################################### */

// ### MAP
// PARA QUÉ VALE: transformar cada elemento (precios a euros, nombres a mayúsculas...).
// USA: @map, @toUpperCase, @toFixed
{
    const preciosUSD = [1.0, 1.5, 2.0];
    const preciosEUR = preciosUSD.map(precio => `${(precio * 0.92).toFixed(2)}€`);

    const invitados = ["carlos", "ana"];
    const iniciales = invitados.map(nombre => nombre[0].toUpperCase());
}

// ### FILTER
// PARA QUÉ VALE: quedarse con los que cumplen algo (y encadenar con map).
// USA: @map, @filter, @toUpperCase
{
    const productos = [
        { nombre: "camiseta", precio: 15, stock: true },
        { nombre: "zapatos", precio: 50, stock: false }
    ];
    const nombresProductosCaros = productos
        .filter(prod => prod.precio > 20)
        .map(prod => prod.nombre.toUpperCase());
    const productosFiltrados = productos.filter(prod => prod.stock && prod.precio < 500);
}

// ### REDUCE
// PARA QUÉ VALE: sumar todo (total de un carrito, ingresos...).
// USA: @filter, @reduce
{
    const carrito = [{ articulo: "Libro", precio: 15, cantidad: 2 }, { articulo: "Boli", precio: 2, cantidad: 5 }];
    const totalFactura = carrito.reduce((acumulador, item) => {
        return acumulador + (item.precio * item.cantidad);
    }, 0);

    const transacciones = [{ categoria: "Electrónica", monto: 300, estado: "completado" }];
    const ingresos = transacciones
        .filter(t => t.categoria === "Electrónica" && t.estado === "completado")
        .reduce((total, t) => total + t.monto, 0);
}

// ### FIND
// PARA QUÉ VALE: encontrar el primero que cumple algo y su posición.
// USA: @find, @findIndex, @some, @includes, @console.log
{
    const comentarios = [{ id: 101, texto: "Me encanta" }, { id: 102, texto: "Le daría una bofetada" }];
    const comentarioToxico = comentarios.find(c => c.texto.includes("bofetada"));
    const indiceToxico = comentarios.findIndex(c => c.texto.includes("bofetada"));

    // find + some (libro con un tag)
    const biblioteca = [{ titulo: "Aprende JS", tags: ["web", "AI"] }];
    const libroEncontrado = biblioteca.find(libro => libro.tags.some(tag => tag.includes("AI")));
    console.log(libroEncontrado?.titulo);       // ?. → si no lo encuentra no da error
}

// ### SOME EVERY
// PARA QUÉ VALE: ¿alguno cumple? / ¿todos cumplen?
// USA: @some, @every, @trim
{
    const pasajeros = [{ nombre: "Luis", check: true, vip: false }, { nombre: "Marta", check: true, vip: true }];
    const todosSeguros = pasajeros.every(p => p.check);
    const hayVip = pasajeros.some(p => p.vip);

    // Formulario válido: todos los campos rellenos
    const camposRequeridos = ["nombre", "email"];
    const formularioUsuario = { nombre: "Alejandro", email: "" };
    const esFormularioValido = camposRequeridos.every(campo => {
        const valor = formularioUsuario[campo];
        return valor !== undefined && valor.trim() !== "";
    });
}

// ### SORT
// PARA QUÉ VALE: ordenar números o textos.
// USA: @sort, @localeCompare
{
    let nums = [10, 1, 5];
    nums.sort((a, b) => a - b);          // de menor a mayor
    nums.sort((a, b) => b - a);          // de mayor a menor

    let textos = ["hola", "adeu"];
    textos.sort((a, b) => a.localeCompare(b));   // A → Z
    textos.sort((a, b) => b.localeCompare(a));   // Z → A
}

// ### SET
// PARA QUÉ VALE: quitar repetidos.
// USA: @Array.from
{
    const inicialesConDuplicados = ["C", "A", "C", "B", "A"];
    const inicialesUnicas = Array.from(new Set(inicialesConDuplicados));   // ["C","A","B"]
}

// ### CONTAR REPETIDOS
// PARA QUÉ VALE: contar cuántas veces sale cada valor (votos).
// USA: @filter, @reduce
{
    const votos = ["JS", "Python", "JS", "JS", "Rust", "Python"];

    // Uno concreto
    const totalVotosJS = votos.filter(voto => voto == "JS").length;

    // Todos a la vez
    const conteoVotos = votos.reduce((acumulador, lenguaje) => ({
        ...acumulador, [lenguaje]: (acumulador[lenguaje] || 0) + 1
    }), {});
    // { JS: 3, Python: 2, Rust: 1 }
}

// ### ARRAY FROM
// PARA QUÉ VALE: crear un array [1, 2, ..., n] o convertir lo de querySelectorAll en array.
// USA: @querySelectorAll, @Array.from, @parseInt
{
    const totalPaginas = parseInt(prompt("Número de páginas"));
    const paginas = Array.from(new Array(totalPaginas), (_, indice) => indice + 1);

    const lis = Array.from(document.querySelectorAll("li"));
}

// ### FILTRAR POR TIPO
// PARA QUÉ VALE: separar textos, números y booleanos de un array (BOM Ej2).
// USA: @filter, @sort, @localeCompare, @document.write
{
    var valors = [true, 5, false, "hola", "adeu", 2];
    var textos = valors.filter(valor => typeof valor === "string");
    textos.sort((a, b) => b.localeCompare(a));
    var booleans = valors.filter(valor => typeof valor === "boolean");
    var numeros = valors.filter(valor => typeof valor === "number");
    document.write("Suma: " + (numeros[0] + numeros[1]) + "<br>");   // ¡con paréntesis!
}

// ### OBJETOS
// PARA QUÉ VALE: objetos { clave: valor } y arrays de objetos.
// USA: @forEach, @console.log
{
    const producto = { id: 1, nombre: "Patata", precio: 1 };
    producto.nombre;          // "Patata"
    producto["precio"];       // 1 (con corchetes si la clave está en una variable)

    const baseDeDatos = [
        { id: 1, nombre: "Patata", precio: 1 },
        { id: 2, nombre: "Cebolla", precio: 1.2 }
    ];
    baseDeDatos.forEach(info => console.log(info.nombre, info.precio));
}



/* #####################################################################################
   CLASES
   ##################################################################################### */

// ### CLASES POO
// PARA QUÉ VALE: clase con atributos privados, getters y métodos (EjerUnit4 ej1).
// USA: @toFixed, @console.log
{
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

        calcularSubtotal() {
            return this.#cantidad * this.#articulo.precio;
        }
    }

    class Factura {
        #elementos;
        #iva;
        #total;

        constructor(elementos, iva) {
            this.#elementos = elementos;
            this.#iva = iva;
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
            console.log("Total de la factura: " + this.#total.toFixed(2) + " euros");
        }
    }

    let articulo1 = new Articulo("Teclado", 25);
    let elemento1 = new Elemento(2, articulo1);
    let factura = new Factura([elemento1], 21);
    factura.calcularTotal();
    factura.mostrarTotal();
}

// ### HERENCIA
// PARA QUÉ VALE: clase hija con extends y super (EjerUnit4 ej2: Animal, Vaca, Tigre).
// USA: @console.log
{
    class Animal {
        #nombre;
        #especie;

        constructor(nombre, especie) {
            this.#nombre = nombre;
            this.#especie = especie;
        }

        get nombre() { return this.#nombre; }
        set nombre(nombre) { this.#nombre = nombre; }
    }

    class Vaca extends Animal {
        #cantidadLeche;

        constructor(nombre, especie, cantidadLeche) {
            super(nombre, especie);           // PRIMERO el constructor del padre
            this.#cantidadLeche = cantidadLeche;
        }

        get cantidadLeche() { return this.#cantidadLeche; }

        actualizarCantidadLeche(litrosLeche) {
            this.#cantidadLeche += litrosLeche;
        }
    }

    const vaca1 = new Vaca("Lola", "Bovina", 0);
    vaca1.actualizarCantidadLeche(5);
    console.log("Vaca:", vaca1.nombre);                  // el nombre del getter, igual escrito
    console.log("Litros de leche:", vaca1.cantidadLeche);
    // ¡OJO! En tu ej2 se ponía vaca1.litrosLeche, pero el getter se llama cantidadLeche.
}



/* #####################################################################################
   EJERCICIOS COMPLETOS TIPO EXAMEN
   ##################################################################################### */

// ### EJ AGENDA
// PARA QUÉ VALE: ejExamen ej3: añadir contactos con radio (delante del marcado) + subir / bajar.
// USA: @getElementById, @querySelector, @querySelectorAll, @addEventListener, @createElement, @appendChild, @insertBefore, @innerHTML, @nextElementSibling, @previousElementSibling
{
    window.onload = () => {
        // Devuelve el li que tiene el radio marcado (o null)
        const getSeleccionado = () => {
            let seleccionado = null;
            document.querySelectorAll("#lista-contactos li").forEach(element => {
                let radio = element.querySelector("input[type='radio']");
                if (radio.checked) {
                    seleccionado = element;
                }
            });
            return seleccionado;
        };

        document.getElementById("btn-anadir").addEventListener("click", () => {
            let nombre = document.getElementById("input-nombre").value;
            let telefono = document.getElementById("input-telefono").value;
            let lista = document.getElementById("lista-contactos");

            if (nombre === "" || telefono === "") {
                alert("Rellena nombre y teléfono");
                return;
            }

            let nuevoLi = document.createElement("li");
            nuevoLi.innerHTML = "<input type='radio' name='contacto'> Nombre: " + nombre + " Telef.: " + telefono;

            let seleccionado = getSeleccionado();
            if (seleccionado) {
                lista.insertBefore(nuevoLi, seleccionado);
            } else {
                lista.appendChild(nuevoLi);
            }
        });

        document.getElementById("btn-subir").addEventListener("click", () => {
            let lista = document.getElementById("lista-contactos");
            let seleccionado = getSeleccionado();
            if (seleccionado && seleccionado.previousElementSibling) {
                lista.insertBefore(seleccionado, seleccionado.previousElementSibling);
            }
        });

        document.getElementById("btn-bajar").addEventListener("click", () => {
            let lista = document.getElementById("lista-contactos");
            let seleccionado = getSeleccionado();
            if (seleccionado && seleccionado.nextElementSibling) {
                lista.insertBefore(seleccionado, seleccionado.nextElementSibling.nextElementSibling);
            }
        });
    };
}

// ### EJ TAREAS
// PARA QUÉ VALE: ejExamen ej4: lista de tareas con checkbox, marcar todos y borrar marcados.
// USA: @getElementById, @querySelector, @querySelectorAll, @addEventListener, @createElement, @appendChild, @remove, @innerHTML, @firstElementChild, @forEach
{
    window.onload = () => {
        document.getElementById("btn-anadir").addEventListener("click", () => {
            let texto = document.getElementById("input-tarea").value;
            let lista = document.getElementById("lista-tareas");
            if (texto.trim() === "") return;

            let nuevoLi = document.createElement("li");
            nuevoLi.innerHTML = "<input type='checkbox' class='check-item'> <span>" + texto + "</span>";
            lista.appendChild(nuevoLi);
            document.getElementById("input-tarea").value = "";
        });

        document.getElementById("btn-borrar").addEventListener("click", () => {
            let lista = document.getElementById("lista-tareas");
            document.querySelectorAll("#lista-tareas li").forEach(element => {
                let checkbox = element.querySelector("input[type='checkbox']");
                if (checkbox.checked) {
                    if (lista.firstElementChild == element) {
                        checkbox.checked = false;          // el de "todos" no se borra
                    } else {
                        element.remove();
                    }
                }
            });
        });

        document.getElementById("check-todos").addEventListener("click", () => {
            let marcado = document.getElementById("check-todos").checked;
            document.querySelectorAll("input[type='checkbox']").forEach(element => {
                element.checked = marcado;
            });
        });
    };
}

// ### EJ DESPLEGABLES
// PARA QUÉ VALE: ejExamen ej1: copiar, vaciar y mover opciones entre dos select.
// USA: @getElementById, @querySelectorAll, @addEventListener, @appendChild, @innerHTML, @textContent, @selectedIndex, @forEach
{
    window.onload = () => {
        document.getElementById("btnCopiar").addEventListener("click", () => {
            let desplegable1 = document.getElementById("desplegable1");
            let desplegable2 = document.getElementById("desplegable2");
            desplegable1.querySelectorAll("option").forEach(element => {
                if (element.selected && element.value !== "") {
                    desplegable2.innerHTML += "<option value='" + element.value + "'>" + element.textContent + "</option>";
                }
            });
        });

        document.getElementById("btnVaciar").addEventListener("click", () => {
            document.getElementById("desplegable2").innerHTML = "";
        });

        document.getElementById("btnMover").addEventListener("click", () => {
            let desplegable1 = document.getElementById("desplegable1");
            let desplegable2 = document.getElementById("desplegable2");
            if (desplegable1.selectedIndex > 0) {          // que no mueva "Selecciona una opción"
                desplegable2.appendChild(desplegable1.options[desplegable1.selectedIndex]);
            }
        });
    };
}

// ### EJ CONTACTOS TABLA
// PARA QUÉ VALE: ejExamen ej2 terminado: fila con checkbox, nombre y correo, y X para eliminar.
// USA: @getElementById, @addEventListener, @createElement, @appendChild, @remove, @textContent, @setAttribute, @className
{
    window.onload = () => {
        const nombre = document.getElementById("nombre");
        const email = document.getElementById("email");
        const boton = document.getElementById("anadir");
        const lista = document.getElementById("lista");

        boton.addEventListener("click", () => {
            if (nombre.value === "" || email.value === "") {
                alert("Rellena todos los campos");
            } else {
                let fila = document.createElement("tr");

                // Columna 1: checkbox
                let td1 = document.createElement("td");
                let checkbox = document.createElement("input");
                checkbox.setAttribute("type", "checkbox");
                td1.appendChild(checkbox);

                // Columna 2: nombre y correo
                let td2 = document.createElement("td");
                td2.textContent = nombre.value + " - " + email.value;

                // Columna 3: botón eliminar
                let td3 = document.createElement("td");
                let borrar = document.createElement("button");
                borrar.textContent = "X";
                borrar.className = "borrar";
                borrar.addEventListener("click", () => {
                    fila.remove();
                });
                td3.appendChild(borrar);

                fila.appendChild(td1);
                fila.appendChild(td2);
                fila.appendChild(td3);
                lista.appendChild(fila);

                nombre.value = "";
                email.value = "";
            }
        });
    };
}

// ### EJ CARRITO
// PARA QUÉ VALE: la factura: alta de productos, precio, unidades, importe, cesta, total y borrar.
// USA: @getElementById, @querySelectorAll, @addEventListener, @onclick, @remove, @innerHTML, @textContent, @selectedIndex, @children, @firstElementChild
{
    window.onload = () => {
        let total = 0;

        // Pone el total en el pie de la tabla
        const pintarTotal = () => {
            document.getElementById("tfoot").innerHTML =
                "<tr><td></td><td></td><td>Total</td><td align='right'>" + total.toFixed(2) + "</td><td></td></tr>";
        };

        // Pone el click a todas las X (llamarla después de cada innerHTML +=)
        const eliminarFila = () => {
            Array.from(document.querySelectorAll("#tabla img")).forEach(element => {
                element.onclick = function () {
                    let fila = element.closest("tr");
                    total -= Number(fila.children[3].textContent);
                    fila.remove();
                    pintarTotal();
                };
            });
        };

        // Alta de producto en el select (sin repetir)
        document.getElementById("botonAñadir").addEventListener("click", () => {
            let producto = document.getElementById("producto2").value;
            let precio = document.getElementById("precio2").value;
            let repetido = false;
            document.querySelectorAll("option").forEach(element => {
                if (element.id == producto) {
                    alert("este producto ya existe");
                    repetido = true;
                }
            });
            if (repetido == false) {
                document.getElementById("producto").innerHTML +=
                    "<option value='" + precio + "' id='" + producto + "'>" + producto + "</option>";
            }
        });

        // Al elegir producto → su precio
        document.getElementById("producto").addEventListener("change", () => {
            document.querySelectorAll("option").forEach(element => {
                if (element.selected) {
                    document.getElementById("precio").value = element.value;
                }
            });
        });

        // Al escribir unidades → importe (rojo si no es número)
        document.getElementById("unidades").addEventListener("input", () => {
            let importe = document.getElementById("importe");
            let unidades = Number(document.getElementById("unidades").value);
            if (!isNaN(unidades)) {
                importe.value = Number(document.getElementById("precio").value) * unidades;
                document.getElementById("unidades").style.borderColor = "black";
            } else {
                importe.value = "0";
                document.getElementById("unidades").style.borderColor = "red";
            }
        });

        // Añadir a la cesta (si ya está, suma unidades e importe)
        document.getElementById("botonCesta").addEventListener("click", () => {
            let select = document.getElementById("producto");
            if (select.firstElementChild.selected) {
                alert("Selecciona un producto");
                return;
            }
            let tbody = document.getElementById("tabla").firstElementChild.nextElementSibling;
            let elegido = select.options[select.selectedIndex];
            let unidades = Number(document.getElementById("unidades").value);
            let importeNuevo = Number(elegido.value) * unidades;
            let encontrado = false;

            tbody.querySelectorAll("tr").forEach(fila => {
                if (fila.firstElementChild.textContent == elegido.id) {
                    encontrado = true;
                    fila.children[2].textContent = Number(fila.children[2].textContent) + unidades;
                    fila.children[3].textContent = Number(fila.children[3].textContent) + importeNuevo;
                }
            });

            if (encontrado == false) {
                tbody.innerHTML += "<tr><td>" + elegido.id + "</td><td>" + elegido.value + "</td><td>" +
                    unidades + "</td><td>" + importeNuevo + "</td><td><img src='x.png' width='25' height='25'></td></tr>";
            }
            total += importeNuevo;
            pintarTotal();
            eliminarFila();
        });

        // Borrar cesta
        document.getElementById("botonBorrar").addEventListener("click", () => {
            document.getElementById("tabla").firstElementChild.nextElementSibling.innerHTML = "";
            total = 0;
            pintarTotal();
        });
    };
}

// ### EJ VERDURAS
// PARA QUÉ VALE: mini proyecto 2: tarjetas desde un array, botón + y -, lista del carrito y total.
// USA: @getElementById, @querySelector, @addEventListener, @createElement, @appendChild, @remove, @textContent, @setAttribute, @classList, @children
{
    window.onload = function () {
        const baseDeDatos = [
            { id: 1, nombre: "Patata", precio: 1, imagen: "patata.jpg" },
            { id: 2, nombre: "Cebolla", precio: 1.2, imagen: "cebolla.jpg" }
        ];
        const divisa = "€";
        const DOMitems = document.querySelector("#items");

        function calcularTotal() {
            let total = 0;
            Array.from(document.getElementById("carrito").children).forEach((li) => {
                let partes = li.textContent.split(" - ");        // "x2 - Patata - 1€"
                let cantidad = Number(partes[0].slice(1));
                let precio = parseFloat(partes[2]);
                total = total + cantidad * precio;
            });
            document.getElementById("total").textContent = total.toFixed(2);
        }

        function anyadirProductoAlCarrito() {
            let producto = this.previousElementSibling.previousElementSibling.textContent;
            let precio = this.previousElementSibling.textContent;
            let lista = document.getElementById("carrito");
            let encontrado = false;
            Array.from(lista.children).forEach((li) => {
                let partes = li.textContent.split(" - ");
                if (partes[1] === producto) {
                    let cantidad = Number(partes[0].slice(1)) + 1;
                    li.textContent = `x${cantidad} - ${producto} - ${precio}`;
                    encontrado = true;
                }
            });
            if (encontrado === false) {
                let li = document.createElement("li");
                li.textContent = `x1 - ${producto} - ${precio}`;
                lista.appendChild(li);
            }
            calcularTotal();
        }

        function quitarProductoDelCarrito() {
            let producto = this.previousElementSibling.previousElementSibling.previousElementSibling.textContent;
            Array.from(document.getElementById("carrito").children).forEach((li) => {
                let partes = li.textContent.split(" - ");
                if (partes[1] === producto) {
                    let cantidad = Number(partes[0].slice(1)) - 1;
                    if (cantidad === 0) {
                        li.remove();
                    } else {
                        li.textContent = `x${cantidad} - ${producto} - ${partes[2]}`;
                    }
                }
            });
            calcularTotal();
        }

        baseDeDatos.forEach((info) => {
            const miNodo = document.createElement("div");
            miNodo.classList.add("card", "col-sm-4");
            const miNodoCardBody = document.createElement("div");
            miNodoCardBody.classList.add("card-body");
            const miNodoTitle = document.createElement("h5");
            miNodoTitle.textContent = info.nombre;
            const miNodoImagen = document.createElement("img");
            miNodoImagen.setAttribute("src", info.imagen);
            const miNodoPrecio = document.createElement("p");
            miNodoPrecio.textContent = `${info.precio}${divisa}`;
            const miNodoBoton = document.createElement("button");
            miNodoBoton.textContent = "+";
            miNodoBoton.addEventListener("click", anyadirProductoAlCarrito);
            const miNodoBotonMenos = document.createElement("button");
            miNodoBotonMenos.textContent = "-";
            miNodoBotonMenos.addEventListener("click", quitarProductoDelCarrito);

            // Orden: imagen, título, precio, +, -  (por eso los previousElementSibling)
            miNodoCardBody.appendChild(miNodoImagen);
            miNodoCardBody.appendChild(miNodoTitle);
            miNodoCardBody.appendChild(miNodoPrecio);
            miNodoCardBody.appendChild(miNodoBoton);
            miNodoCardBody.appendChild(miNodoBotonMenos);
            miNodo.appendChild(miNodoCardBody);
            DOMitems.appendChild(miNodo);
        });

        document.querySelector("#boton-vaciar").addEventListener("click", () => {
            document.getElementById("carrito").textContent = "";
            calcularTotal();
        });
    };
}

// ### EJ TABLA PRIMOS
// PARA QUÉ VALE: Ex 5.5: tabla 10x10 con primos en amarillo + borrar fila / columna.
// USA: @getElementById, @querySelectorAll, @addEventListener, @remove, @innerHTML, @disabled, @cells, @deleteCell, @parseInt
{
    window.onload = () => {
        function esPrimo(n) {
            if (n < 2) return false;
            for (let d = 2; d * d <= n; d++) {
                if (n % d === 0) return false;
            }
            return true;
        }

        document.getElementById("CrearTabla").addEventListener("click", () => {
            let html = "<table border>";
            let numero = 1;
            for (let i = 0; i < 10; i++) {
                html += "<tr>";
                for (let j = 0; j < 10; j++) {
                    if (esPrimo(numero)) {
                        html += "<td style='background-color: yellow'>";
                    } else {
                        html += "<td>";
                    }
                    html += numero + "</td>";
                    numero++;
                }
                html += "</tr>";
            }
            html += "</table>";
            document.getElementById("contenedor").innerHTML = html;
            document.getElementById("EliminarFila").disabled = false;
            document.getElementById("EliminarColumna").disabled = false;
        });

        document.getElementById("EliminarFila").addEventListener("click", () => {
            const filas = document.querySelectorAll("#contenedor tr");
            const n = parseInt(prompt("¿Qué fila quieres eliminar? (1-" + filas.length + ")"));
            if (n >= 1 && n <= filas.length) {
                filas[n - 1].remove();
            } else {
                alert("Número no válido");
            }
        });

        document.getElementById("EliminarColumna").addEventListener("click", () => {
            const filas = document.querySelectorAll("#contenedor tr");
            const totalColumnas = filas[0].cells.length;
            const n = parseInt(prompt("¿Qué columna quieres eliminar? (1-" + totalColumnas + ")"));
            if (n >= 1 && n <= totalColumnas) {
                for (let i = 0; i < filas.length; i++) {
                    filas[i].deleteCell(n - 1);
                }
            } else {
                alert("Número no válido");
            }
        });
    };
}

// ### EJ LISTA BOTONES
// PARA QUÉ VALE: Ex 5.3: añadir al final, en posición, borrar, sustituir, vaciar, clonar, mover.
// USA: @getElementById, @querySelectorAll, @document.images, @addEventListener, @createElement, @appendChild, @insertBefore, @removeChild, @replaceChild, @cloneNode
{
    window.onload = () => {
        const lista = document.getElementById("list");
        const lis = () => Array.from(document.querySelectorAll("#list li"));   // siempre actualizado

        document.getElementById("boton1").addEventListener("click", () => {   // al final
            lista.innerHTML += "<li>" + prompt("Texto a añadir: ") + "</li>";
        });
        document.getElementById("boton2").addEventListener("click", () => {   // en posición
            const pos = prompt("¿En qué posición?");
            const nuevoLi = document.createElement("li");
            nuevoLi.textContent = prompt("Texto a añadir:");
            if (lis()[pos - 1]) lista.insertBefore(nuevoLi, lis()[pos - 1]);
            else alert("posición no válida");
        });
        document.getElementById("boton3").addEventListener("click", () => {   // borrar posición
            const pos = prompt("¿Qué posición quieres borrar?");
            if (lis()[pos - 1]) lista.removeChild(lis()[pos - 1]);
            else alert("posición no válida");
        });
        document.getElementById("boton4").addEventListener("click", () => {   // sustituir
            const pos = prompt("¿Qué posición sustituyes?");
            const nuevoLi = document.createElement("li");
            nuevoLi.textContent = prompt("Texto:");
            if (lis()[pos - 1]) lista.replaceChild(nuevoLi, lis()[pos - 1]);
            else alert("posición no válida");
        });
        document.getElementById("boton5").addEventListener("click", () => {   // vaciar
            lista.innerHTML = "";
        });
        document.getElementById("boton6").addEventListener("click", () => {   // clonar
            const pos = prompt("¿De qué posición clonas?");
            if (lis()[pos - 1]) lista.appendChild(lis()[pos - 1].cloneNode(true));
        });
        document.getElementById("boton7").addEventListener("click", () => {   // mover al final
            const pos = prompt("¿Qué posición mueves al final?");
            if (lis()[pos - 1]) lista.appendChild(lis()[pos - 1]);
        });

        // Papelera de cada li
        Array.from(document.images).forEach(element => {
            element.addEventListener("click", function () {
                lista.removeChild(this.parentNode);
            });
        });
    };
}

// ### EJ LISTA SELECCIONAR TODO
// PARA QUÉ VALE: ej3 (lista): añadir con checkbox, "seleccionar todo", y Borrar solo activo si hay marcados.
// USA: @getElementById, @querySelectorAll, @addEventListener, @createElement, @appendChild, @remove, @innerHTML, @disabled, @parentElement, @Array.from
{
    // HTML: <script src="script.js" defer>  input#texto  button#añadir  button#borrar (disabled)
    //       <ul id="lista"><input type="checkbox" id="todos"> Seleccionar todo</ul>
    const añadir = document.getElementById("añadir");
    const borrar = document.getElementById("borrar");
    const texto = document.getElementById("texto");
    const lista = document.getElementById("lista");
    const todos = document.getElementById("todos");
    const checkBox = "<input type='checkbox' class='item'>";   // class, no id (el id "todos" no se repite)

    window.onload = () => {
        // Activa Borrar solo si hay alguno marcado
        const comprobarBorrar = () => {
            const a = Array.from(document.querySelectorAll('input[type="checkbox"]'));
            borrar.disabled = !a.some(element => element.checked);
        };

        añadir.addEventListener("click", () => {
            if (texto.value.trim() === "") return;           // no añadir vacíos
            let nuevoLi = document.createElement("li");
            nuevoLi.innerHTML = checkBox + texto.value;
            lista.appendChild(nuevoLi);
            texto.value = "";
        });

        todos.addEventListener("click", () => {
            document.querySelectorAll('input[type="checkbox"]').forEach(element => {
                element.checked = todos.checked;              // todos igual que "todos"
            });
        });

        borrar.addEventListener("click", () => {
            todos.checked = false;                            // el de "todos" no se borra, se desmarca
            document.querySelectorAll(".item").forEach(element => {
                if (element.checked) {
                    element.parentElement.remove();           // borra el li del checkbox
                }
            });
            comprobarBorrar();                                // ya no queda nada marcado → deshabilita
        });

        // Cualquier cambio de un checkbox dentro de la lista
        lista.addEventListener("change", comprobarBorrar);
    };
}

// ### EJ EMPLEADOS
// PARA QUÉ VALE: Ex 5.6: añadir empleados a la tabla y borrarlos con el enlace Delete.
// USA: @getElementById, @document.links, @addEventListener, @preventDefault, @remove, @innerHTML, @firstElementChild, @closest, @Array.from, @forEach
{
    window.onload = () => {
        const eliminarFila = () => {
            Array.from(document.links).forEach(element => {
                element.addEventListener("click", function (event) {
                    event.preventDefault();
                    this.closest("tr").remove();
                });
            });
        };

        document.getElementById("addEmpButton").addEventListener("click", () => {
            const nombre = document.getElementById("name").value;
            const email = document.getElementById("email").value;
            const salario = document.getElementById("salary").value;
            const tabla = document.getElementById("employeetable");
            tabla.firstElementChild.innerHTML += "<tr><td>" + nombre + "</td><td>" + email + "</td><td>" +
                salario + "</td><td><a href='#'>Delete</a></td></tr>";
            eliminarFila();
        });

        eliminarFila();
    };
}

/* ======================================  FIN  ====================================== */
