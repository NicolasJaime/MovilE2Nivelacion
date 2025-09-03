const listaDeTareas = [
    { id: 1, descripcion: "Comprar víveres", completada: false, urgente: true },
    { id: 2, descripcion: "Responder correos", completada: true, urgente: false },
    { id: 3, descripcion: "Terminar informe", completada: false, urgente: true },
    { id: 4, descripcion: "Llamar al banco", completada: false, urgente: false },
    { id: 5, descripcion: "Planificar reunión", completada: true, urgente: true },
    { id: 6, descripcion: "Pagar facturas", completada: false, urgente: true }
];
document.addEventListener("DOMContentLoaded", () => {
    const btnMostrarUrgentes = document.getElementById("mostrar-tareas-urgentes");
    const ulTareasUrgentes = document.getElementById("lista-tareas-urgentes");
    btnMostrarUrgentes.addEventListener("click", () => {
        const tareasFiltradas = listaDeTareas.filter(tarea => !tarea.completada && tarea.urgente);
        ulTareasUrgentes.innerHTML = "";
        tareasFiltradas.forEach(tarea => {
            const li = document.createElement("li");
            li.textContent = tarea.descripcion;
            ulTareasUrgentes.appendChild(li);
        });
        console.log(tareasFiltradas);
    });
});

