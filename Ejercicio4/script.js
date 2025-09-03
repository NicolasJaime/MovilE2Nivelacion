let tareas = [];
const botonAgregar = document.getElementById("agregar-tarea");
const listaTareasUl = document.getElementById("lista-tareas");
botonAgregar.addEventListener('click', () => {
    const nuevaTarea = prompt("Escribe el nombre de la nueva tarea:");
    if (nuevaTarea !== null && nuevaTarea !== "") {
        tareas.push(nuevaTarea);
        dibujarTareas();
    }
});
function dibujarTareas() {
    listaTareasUl.innerHTML = ''; 
    tareas.forEach(tarea => {
        const li = document.createElement('li');
        li.textContent = tarea;
        listaTareasUl.appendChild(li);
    });
}
