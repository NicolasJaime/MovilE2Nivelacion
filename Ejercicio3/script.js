const rojo = document.getElementById("btn-rojo");
const verde = document.getElementById("btn-verde");
const azul = document.getElementById("btn-azul");

rojo.addEventListener('click', () =>{
    const cuerpo = document.body;
    cuerpo.style.backgroundColor = "red"; 
});
verde.addEventListener('click', () =>{
    const cuerpo = document.body;
    cuerpo.style.backgroundColor = "green"; 
});
azul.addEventListener('click', () =>{
    const cuerpo = document.body;
    cuerpo.style.backgroundColor = "blue"; 
});