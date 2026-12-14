const texto = document.getElementById('tarea');
const prioridad = document.getElementById('prioridad');
const añadir = document.getElementById('anadir');
const limpiar = document.getElementById('limpiar');
const lista = document.getElementById('lista-tareas');
const urgentes = document.getElementById('solo-urgentes');

window.onload = () => {

        añadir.addEventListener('click', () => {
            let nuevoLi = document.createElement('li');
            const check = "<input type='checkbox'>"
            nuevoLi.innerHTML = check + texto.value;

            if(prioridad.value === 'urgente'){
                nuevoLi.className = 'urgente'
            }
            lista.appendChild(nuevoLi); 

        })

        urgentes.addEventListener('click', () => {
            document.querySelectorAll('li').forEach(element => {

                if(element.className !== 'urgente' && urgentes.checked){
                    element.style.display = 'none'
                }else{
                    element.style.display = ''
                }
            })
        })

    lista.addEventListener('change', () => {
    lista.querySelectorAll('input[type="checkbox"]').forEach(element => {
        element.parentElement.classList.toggle('completada', element.checked);
    });

    limpiar.disabled = comprobarCompletas();
    });

    function comprobarCompletas() {
    let che = 0;

    lista.querySelectorAll('input[type="checkbox"]').forEach(element => {
        if (element.checked) {
        che = 1;
        }
    });

    // El return va FUERA del forEach, cuando ya ha revisado todos
    if (che === 0) {
        return true;
    } else {
        return false;
    }
}
    
    limpiar.addEventListener('click', () => {
        lista.querySelectorAll('input[type="checkbox"]').forEach(element => {
        if (element.checked) {
            element.parentElement.remove()
        }
    });
    })

}