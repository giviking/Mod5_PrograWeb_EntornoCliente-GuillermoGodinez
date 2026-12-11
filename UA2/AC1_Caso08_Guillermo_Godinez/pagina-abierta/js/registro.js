// registro.js - Clase Registro (ESQUELETO DE APOYO)

// Reglas del negocio (constantes): ya están listas
const PRECIO_EXTRA = 1000;          // Forro para regalo
const CANTIDAD_DESCUENTO = 3;      // desde esta cantidad hay descuento
const PORCENTAJE_DESCUENTO = 10;   // % de descuento

class Registro {
  constructor(cliente, item, cantidad, extra, fecha) {
    // Guarde los cinco datos en this. Pistas:
    // cantidad llega como texto → Number(cantidad)
    // fecha: si no viene, new Date().toISOString()
    this.cliente = cliente;
    this.item = item;
    this.cantidad = Number(cantidad);
    this.extra = Boolean(extra);
    this.fecha = fecha || new Date().toISOString();
  }

  subtotal() {
    // precio del item × cantidad
    //Calcula el precio antes de descuento
    return this.item.precio * this.cantidad;
  }

  descuento() {
    // if: cantidad >= CANTIDAD_DESCUENTO →
    //     subtotal × PORCENTAJE / 100 (redondeado)
    // si no, 0
    //Calcula el descuento aplicable
    if (this.cantidad >= CANTIDAD_DESCUENTO) {
      return Math.round(this.subtotal() * PORCENTAJE_DESCUENTO /100);
    }
    return 0;
  }

  total() {
    // subtotal - descuento + (PRECIO_EXTRA si extra es true; si no, 0)
    //Calcula el total del pedido
    return this.subtotal()
    - this.descuento()
    + (this.extra ? PRECIO_EXTRA : 0);
  }

  resumen() {
    // "cliente · cantidad × nombre · ₡total · fecha"
    // Fecha: new Date(this.fecha).toLocaleDateString("es-CR")
    //Devuelve el pedido formateado
    const totalFormateado = this.total().toLocaleString("es-CR");
    const fechaFormateada = new Data(this.fecha).toLocaleDateString("es-CR");

    return `${this.cliente} . ${this.cantidad} x ${this.item.nombre} . ¢${totalFormateado} . ${fechaFormateada}`;
  }
}

//inicio con la revision de las correcciones
