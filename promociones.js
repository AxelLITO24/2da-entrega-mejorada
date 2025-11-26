
function calcularMitadSegundo(precio, cantidad) {
  const pares = Math.floor(cantidad / 2);
  const totalSinDesc = precio * cantidad;
  const descuento = pares * (precio * 0.5);  // cada segundo producto del par tiene 50% off
  const totalFinal = totalSinDesc - descuento;
  return { totalSinDesc, descuento, totalFinal };
}

function calcularTresPorDos(precio, cantidad) {
  const trios = Math.floor(cantidad / 3);
  const totalSinDesc = precio * cantidad;
  const descuento = trios * precio; // en cada grupo de 3, una unidad se descuenta
  const totalFinal = totalSinDesc - descuento;
  return { totalSinDesc, descuento, totalFinal };
}

function calcularDiezPorcMayorA30000(precio, cantidad) {
  const totalSinDesc = precio * cantidad;
  const aplica = totalSinDesc > 30000;
  const descuento = aplica ? totalSinDesc * 0.10 : 0;
  const totalFinal = totalSinDesc - descuento;
  return { totalSinDesc, descuento, totalFinal, aplica };
}

function formatear(n) {
  return "$ " + Math.round(n).toLocaleString("es-AR");
}

window.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("form-promos");
  const out = document.getElementById("resultado");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const precio = parseFloat(document.getElementById("precio").value || "0");
    const cantidad = parseInt(document.getElementById("cantidad").value || "0", 10);
    const promoElegida = (new FormData(form)).get("promo");

    if (!precio || !cantidad || !promoElegida) {
      out.innerHTML = "<p>Completá precio, cantidad y elegí una promoción.</p>";
      return;
    }

    let r = null;
    let nombrePromo = "";
    let detalleExtra = "";

    if (promoElegida === "mitadSegundo") {
      r = calcularMitadSegundo(precio, cantidad);
      nombrePromo = "Llevás 2 y el segundo al 50%";
      detalleExtra = "En cada par de productos solo pagás la mitad del segundo.";
    }

    if (promoElegida === "tresPorDos") {
      r = calcularTresPorDos(precio, cantidad);
      nombrePromo = "3x2 en productos seleccionados";
      detalleExtra = "Por cada grupo de 3 unidades, solo pagás 2 (una se descuenta completa).";
    }

    if (promoElegida === "diezPorcMayorA30000") {
      r = calcularDiezPorcMayorA30000(precio, cantidad);
      nombrePromo = "10% OFF por compra mayor a $30.000";
      detalleExtra = r.aplica
        ? "Como el total supera los $30.000, se aplica un 10% de descuento sobre el subtotal."
        : "El total no supera los $30.000, por eso no se aplica el 10% de descuento.";
    }

    out.innerHTML = `
      <p><strong>Promoción elegida:</strong> ${nombrePromo}</p>
      <p>${detalleExtra}</p>
      <p><strong>Total sin descuento:</strong> ${formatear(r.totalSinDesc)}</p>
      <p><strong>Descuento aplicado:</strong> ${formatear(r.descuento)}</p>
      <p><strong>Total final a pagar:</strong> ${formatear(r.totalFinal)}</p>
    `;
  });
});
