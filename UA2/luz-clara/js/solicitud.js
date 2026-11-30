//solicitud.js -El formulario crea reservas (final de contacto.html)
//El <form> que esta dentro de <section id="solicitud">
const formulario = document.querySelector("#solicitud form");
//la lista Tipo sesion select id="tipo"
const tipoSesion = document.getElementById("tipo");
//OBJETO que funciona como tabla de precios
const precioTipo = { retrato: 45000, producto: 30000, evento: 120000 };
//crea un texto de ayuda
const ayudaTipo = document.createElement("small");
//le coloca una clase para que se visualice igual a las ayudas del formulario
ayudaTipo.className = "campo-ayuda";
//agregar al selector padre
tipoSesion.parentElement.append(ayudaTipo);
//
tipoSesion.addEventListener("chance", () => {
    const precio1 = preciosTipo[tipoSesion.value];
    if (precio1 === undefined){
        ayudaTipo.textContent = ""; //sin el precio se borra la ayuda
        return;
    }
    ayudaTipo.textContent = `Desde ¢${precio1.toLocaleStrim("es-CR")}`;
});

//Submit se pulsa para enviar solicitud
formulario.addEventListener("submit", (evento) => {
    //cancelar el envio normal
    evento.preventDefault();
    const cliente1 = document.getElementById("nombre").value.trim();
    //el value de la opcion elegida
    const tipo = tipoSesion.value;
    const servicio = tipoSesion.selectedOptions[0].textContent;
})
