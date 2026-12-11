// app.js - Librería Página Abierta (ESQUELETO DE APOYO)
// Complete cada sección en orden. Las pistas dicen QUÉ hacer;
// usted escribe el código.
// Pruebe con Live Server y la consola (F12) después de cada sección.

// ---------- Elementos de la página (YA ESTÁN LISTOS)
const filtro = document.getElementById("filtro");
const listaCatalogo = document.getElementById("lista-catalogo");
const resumenCatalogo = document.getElementById("resumen-catalogo");
const formulario = document.getElementById("formulario");
const cliente = document.getElementById("cliente");
const selItem = document.getElementById("item");
const cantidad = document.getElementById("cantidad");
const extra = document.getElementById("extra");
const estimado = document.getElementById("estimado");
const enviar = document.getElementById("enviar");
const listaRegistros = document.getElementById("lista-registros");
const textoUbicacion = document.getElementById("texto-ubicacion");
//se agregar ubicar
const botonUbicar = document.getElementById("ubicar"); 


// ---------- Datos
const CLAVE_REGISTROS = "pagina-abierta.registros";
const CLAVE_UBICACION = "pagina-abierta.ubicacion";
let catalogo = [];      // se llena con el JSON
let registros = [];     // objetos Registro

// Formato de colones: 18500 → "₡18 500"
const colones = (n) => `₡${n.toLocaleString("es-CR")}`;

// switch: devuelve el nombre visible de cada categoría
function nombreCategoria(categoria) {
  // Pista: switch (categoria) {
  //   case "novela": return "Novela"; … default: … }
  switch (categoria) {
    case "novela":
      return "Novela";
    case "ciencia":
      return "Ciencia";
    case "infantil":
      return "Infantil";
    default:
      return categoria;
  }
}

// ---------- 1. Catálogo
function mostrarCatalogo() {
  // a) elegidos = catalogo.filter(…) según filtro.value ("todos" o categoría)
  // b) destacado = catalogo.find(…) con x.destacado
  // c) vaciar la lista (innerHTML = "") y recorrer elegidos con for…of:
  //    crear un <li> con: nombre · categoría · precio
  //    si NO está disponible: classList.add("agotado") y agregar " (agotado)"
  //    si es el destacado: classList.add("destacado") y prepend;
//    si no, append
  // d) disponibles = elegidos.filter(…); suma con reduce; promedio redondeado
  // e) resumen: "N disponibles · promedio ₡X"

  // Muestra los libros 
  const categoriaSeleccionada = filtro.value;
  const elegidos = catalogo.filter((libro) => (
    categoriaSeleccionada === "todos"
      || libro.categoria === categoriaSeleccionada
  ));

  const destacado = elegidos.find((libro) => libro.destacado);

  listaCatalogo.innerHTML = "";

  for (const libro of elegidos) {
    const elemento = document.createElement("li");

    elemento.textContent =
      `${libro.nombre} · ${nombreCategoria(libro.categoria)} · ${colones(libro.precio)}`;

    if (!libro.disponible) {
      elemento.classList.add("agotado");
      elemento.textContent += " (agotado)";
    }

    if (libro === destacado) {
      elemento.classList.add("destacado");
      elemento.textContent += " ★ Recomendado";
      listaCatalogo.prepend(elemento);
    } else {
      listaCatalogo.append(elemento);
    }
  }

  const disponibles = elegidos.filter((libro) => libro.disponible);
  const sumaPrecios = disponibles.reduce(
    (suma, libro) => suma + libro.precio,
    0
  );
  const promedio = disponibles.length
    ? Math.round(sumaPrecios / disponibles.length)
    : 0;

  resumenCatalogo.textContent =
    `${disponibles.length} disponibles · promedio ${colones(promedio)}`;
}

function llenarSelect() {
  // Por cada disponible: crear <option> con value = codigo
  // y texto = nombre (precio)

  // Llena el selector de libros con los que estan disponibles
  selItem.innerHTML = "";

  for (const libro of catalogo.filter((item) => item.disponible)) {
    const opcion = document.createElement("option");
    opcion.value = libro.codigo;
    opcion.textContent = `${libro.nombre} (${colones(libro.precio)})`;
    selItem.append(opcion);
  }
}

// ---------- 2. Formulario
function registroDelFormulario() {
  // Buscar el item elegido con find (codigo === selItem.value)
  // return new Registro(nombre sin espacios, item, cantidad, extra.checked)

  // Crea un resigro temporal

  const itemElegido = catalogo.find(
    (libro) => libro.codigo === selItem.value
  );

  if (!itemElegido) {
    return null;
  }

  return new Registro(
    cliente.value.trim(),
    itemElegido,
    cantidad.value,
    extra.checked
  ); 
}

function revisarFormulario() {
  // nombreOk: al menos 3 letras (trim) · cantidadOk: Number(cantidad) >= 1
  // classList.toggle("error", …) en el nombre si escribió algo muy corto
  // enviar.disabled = … (apagado si algo no está bien)
  // estimado: "Total estimado: ₡…" con registroDelFormulario().total()

  // Valida los campos y muestra el total aporoximado
  const nombre = cliente.value.trim();
  const nombreOk = nombre.length >= 3;
  const cantidadOk = Number(cantidad.value) >= 1;

  cliente.classList.toggle(
    "error",
    nombre.length > 0 && nombre.length < 3
  );

  enviar.disabled = !(nombreOk && cantidadOk);

  const registro = registroDelFormulario();

  if (registro) {
    estimado.textContent = `Total estimado: ${colones(registro.total())}`;
  } else {
    estimado.textContent = "Total estimado: ₡0";
  }
}

// Pista: addEventListener "input" en cliente y cantidad;
// "change" en item, extra y filtro

// ---------- 3. Historial
function mostrarRegistros() {
  // Vaciar la lista y crear un <li> por registro con r.resumen()

  // Muestra en la pagina el resumen de cada pedido.
  listaRegistros.innerHTML = "";

  for (const registro of registros) {
    const elemento = document.createElement("li");
    elemento.textContent = registro.resumen();
    listaRegistros.append(elemento);
  }
}

function guardarRegistros() {
  // localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros))

  // Guarda los pedidos en el Local
  localStorage.setItem(CLAVE_REGISTROS, JSON.stringify(registros));
}

function cargarRegistros() {
  // getItem → si es null, salir · JSON.parse → map(…) a new Registro(…)

  // Recupera los pedidos 
  const datosGuardados = localStorage.getItem(CLAVE_REGISTROS);

  if (datosGuardados === null) {
    registros = [];
    return;
  }

  try {
    const registrosGuardados = JSON.parse(datosGuardados);

    registros = registrosGuardados.map((datos) => new Registro(
      datos.cliente,
      datos.item,
      datos.cantidad,
      datos.extra,
      datos.fecha
    ));
  } catch (error) {
    console.error("No se pudieron cargar los registros guardados:", error);
    registros = [];
  }
}

// Pista: evento "submit" del formulario: preventDefault, crear, push,
// guardar, mostrar, reset y revisarFormulario()

// Registra los pedidos y actualiza el historial
function registrarPedido(evento) {
  evento.preventDefault();

  const nuevoRegistro = registroDelFormulario();

  if (!nuevoRegistro) {
    return;
  }

  registros.push(nuevoRegistro);
  guardarRegistros();
  mostrarRegistros();

  formulario.reset();
  revisarFormulario();
}

// ---------- 4. Geolocalización
function mostrarUbicacion(ubicacion) {
  // "Ubicación guardada: lat, lng · fecha"

  // Registra un pedido y actualiza el historial guardado y visible

  // Muestra una ubicacion con sus coordenadas y fecha.
  const fechaFormateada =
    new Date(ubicacion.fecha).toLocaleString("es-CR");

  textoUbicacion.textContent =
    `Ubicación guardada: ${ubicacion.lat}, ${ubicacion.lng} · ${fechaFormateada}`;
}

// Pista: click en #ubicar: revisar "geolocation" in navigator,
// getCurrentPosition(éxito, error). En el éxito: objeto { lat, lng, fecha },
// setItem con JSON.stringify y mostrarUbicacion. En el error: el mensaje.

// Solicita la ubicacion, la guarda y muestra
function guardarUbicacion() {
  if (!("geolocation" in navigator)) {
    textoUbicacion.textContent =
      "Este navegador no permite obtener la ubicación.";
    return;
  }

  navigator.geolocation.getCurrentPosition(
    (posicion) => {
      const ubicacion = {
        lat: posicion.coords.latitude.toFixed(4),
        lng: posicion.coords.longitude.toFixed(4),
        fecha: new Date().toISOString()
      };

      localStorage.setItem(
        CLAVE_UBICACION,
        JSON.stringify(ubicacion)
      );

      mostrarUbicacion(ubicacion);
    },
    (error) => {
      textoUbicacion.textContent =
        `No se pudo ubicar: ${error.message}`;
    }
  );
}


// ---------- Inicio
// a) Si hay ubicación guardada, mostrarla
// b) cargarRegistros() y mostrarRegistros()
// c) fetch("data/libros.json") → respuesta.json() →
//    catalogo = datos.libros;
//    mostrarCatalogo(); llenarSelect(); revisarFormulario();


// Carga la ubicación guardada, si existe.
function cargarUbicacion() {
  const datosGuardados = localStorage.getItem(CLAVE_UBICACION);

  if (datosGuardados === null) {
    return;
  }

  try {
    mostrarUbicacion(JSON.parse(datosGuardados));
  } catch (error) {
    console.error("No se pudo cargar la ubicación guardada:", error);
  }
}

// Lee el catálogo y configura la página cuando termina de cargar.
fetch("data/libros.json")
  .then((respuesta) => {
    if (!respuesta.ok) {
      throw new Error(`Error al cargar libros.json: ${respuesta.status}`);
    }

    return respuesta.json();
  })
  .then((datos) => {
    catalogo = datos.libros;

    mostrarCatalogo();
    llenarSelect();

    cargarRegistros();
    mostrarRegistros();
    cargarUbicacion();
    revisarFormulario();

    // Eventos para actualizar el catálogo y el formulario.
    filtro.addEventListener("change", mostrarCatalogo);

    cliente.addEventListener("input", revisarFormulario);
    cantidad.addEventListener("input", revisarFormulario);
    selItem.addEventListener("change", revisarFormulario);
    extra.addEventListener("change", revisarFormulario);

    // Eventos para registrar pedidos y obtener la ubicación.
    formulario.addEventListener("submit", registrarPedido);
    botonUbicar.addEventListener("click", guardarUbicacion);
  })
  .catch((error) => {
    console.error(error);
    listaCatalogo.textContent = "No se pudo cargar el catálogo.";
  });

