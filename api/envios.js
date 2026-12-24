// Costo de envío de TiendaCloud: gratis desde 40 dólares.
const COSTO_ENVIO = 4.99;
const ENVIO_GRATIS_DESDE = 40;

function costoEnvio(total) {
  if (typeof total !== "number" || total < 0) throw new Error("total inválido");
  return total >= ENVIO_GRATIS_DESDE ? 0 : COSTO_ENVIO;
}

module.exports = { costoEnvio };
