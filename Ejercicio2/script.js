let cont = 0;
const boton = document.getElementById("boton-incrementar");
const botoncontador = document.getElementById("contador");
boton.addEventListener('click', () => {
    cont++;
    botoncontador.textContent = cont;
});