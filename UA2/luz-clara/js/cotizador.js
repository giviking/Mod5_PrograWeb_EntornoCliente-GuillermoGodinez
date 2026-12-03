//cotizador.js - estimado en vivo y el boton de envio
//Parte A. Estimado en vivo

//recargos por lugar como objeto
const recargos = { estudio: 0, exteriores: 10000, domicilio: 15000}
//los tres radio del grupo
const radiosLugar = document.getElementsByTagName("lugar");
//Creamos un parrafo nuevo
const estimado = document.createElement("p");
estimado.className = "estimado";
//agrega el grupo de opciones
document.querySelector(".grupo-opciones").append(estimado);