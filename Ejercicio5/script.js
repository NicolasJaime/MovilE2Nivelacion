const realizar = document.getElementById("realizar-suma");
const mostrar = document.getElementById("resultado-suma");

realizar.addEventListener('click', () => {
    const A = prompt("Escribe el primer número de la suma:");
    const B = prompt("Escribe el segundo número de la suma:");
    const a = Number(A);
    const b = Number(B);
    const suma = a + b;
    mostrar.textContent = `El resultado de la suma es: ${suma}`;
});