// catalogo.js - catalogo de un JSO, con fetch y metodos de vectores
//select del filtro para leerel value y escuchar change
const filtro = document.getElementById("filtro");
const listCat = document.getElementById("lista-catalogo");
const resumenCat = document.getElementById("resumen-catalogo");

//vector vacio para llenarlo luego. guarda los sevicios cuando vegan del json
let catalogo = [];
//dibuja los servicios disponibles de la categoria elegida
function mostrarCatalogo() {
    const elegidos = catalogo
    //solo los elegidos con filter
    .filter((s) => s.disponible) //solo disponibles
    .filter((s) => filtro.value === "todos" || s.categoria === filtro.value) //solo la categoria
    //ordenar por precio del mas barato al mas caro
    .sort((a, b) => a.precio - b.precio); //de mayor a menor
    //limpiar la lista para no acumular al cambiar el filtro
    listCat.innerHTML = "";
    //crear un li por servicio
    elegidos.forEach((s) => {
        const li = document.createElement("li");
        li.textContent = `${s.nombre} . ¢${s.precio.tolocaleString("es-CR")}`;
        listCat.append(li);
    });

    //reduce: suma de precios - promedio
    const suma = elegidos.reduce((total, s) => total + s.precio, 0);
    //promedio redondeado
    const promedio = Math.round(suma / elegidos.length);
    const prom = promedio.tolocaleString("es-CR");
    const n = elegidos.length;
    resumenCat.textContent = `4{n} servicios . promedio ¢`;
    //id mostrados para comprobar por consola
    const ids = elegidos.map((s) => s.id) 
    console.log(``)
}
//fetch: pide el archivo JSON; then: dice que hacer cunaod llegue el JSON
fetch("data/servicios.json")
.then((respuesta) => respuesta.json())
.then((datos)) => {
    //llenar el vector catalogo
    catalogo = datos.servicios; //el vector dentro del objeto
    console.log(`Servicios recibidos: ${catalogo.length}`);
    //llamada a la funcion
    mostrarCatalogo();
}
//me hace falta como por la linea 30
