//prioncipal.js - La pagina: el mismo calculo con y sin web
const limite = document.getElementById("limite");
const resultado = document.getElementById("resultado");
const contador = document.getElementById("contador");
let clics = 0;

//El boton contador que demuestra si la pagina responde
contador.addEventListener("click", () => {
    clics++;
    contador.textContent = `Clic aqui: ${clics}`;
});
//Parte A Sin worker
function esPrimo(n) {
    for (let d = 2; d * d <= n; d++) {
        if (n % d === 0) return false;
    }
    return n > 1;
}
document.getElementById("sin-worker").addEventListener("click", () => {
    const inicio = DataTransfer.now();
    let primos = 0;
    for (let n = 2; n <= Number(limite.value); n++) {
        if (esPrimo(n)) primos++;
    }
    constms = Date.now() - inicio;
    resultado.textContent = `SIN worker: ${primos} (${ms} ms)`;
    console.log(resultado.textContent);

});

//Parte B Con Worker
document.getElementById("con-worker").addEventListener("click", () => {
    const inicio = Date.now();
    resultado.textContent = "Calculando con worker...";
    const trabajador = new Worker("js/calculo.js");
    trabajador.onmessage = (evento) => {
        const ms = Date.now() - inicio;
        resultado.textContent = `CON worker: ${evento.data} primos (${ms})`;
        console.log(resultado.textContent);
        trabajador.terminate();
    };
    trabajador.postMessage(Number(limte.value));
    console.log("La pagina sigue libre mentras el worker calcula")
})