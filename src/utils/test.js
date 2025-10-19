const Main = require("iso_8583");
let data = {
  0: "0100", // Tipo de mensaje (MTI) - Indica que es una solicitud de transacción inicial.
  2: "4761739001010119", // Número de tarjeta - El número de tarjeta de crédito o débito del cliente.
  3: "000000", // Código de procesamiento - Indica qué tipo de transacción se está realizando (ej. venta, reverso).
  4: "000000005000", // Monto de la transacción - Indica el monto en la moneda local, expresado en centavos.
  7: "0911131411", // Fecha y hora de la transacción - Indica cuándo se realizó la transacción (formato: MMDDhhmm).
  12: "131411", // Hora local de la transacción - Hora en que se realizó la transacción (formato hhmmss).
  13: "0911", // Fecha de la transacción - Fecha en que se realizó la transacción (formato MMDD).
  14: "2212", // Fecha de caducidad de la tarjeta - Fecha de caducidad de la tarjeta (formato MMYY).
  18: "4111", // Código de categoría del comerciante - Código que clasifica el tipo de comerciante.
  22: "051", // Código de entrada - Indica el método de entrada de la tarjeta (chip, banda magnética, etc.).
  23: "001", // Número de terminal - Identificación del terminal donde se realizó la transacción.
  25: "00", // Código de respuesta - Indica el estado de procesamiento de la transacción.
  26: "12", // Código de captura - Indica si la tarjeta fue capturada (requerido en algunos casos).
  32: "423935", // Código del banco adquirente - Identificador del banco que procesa la transacción.
  33: "111111111", // Código del banco emisor - Identificación del banco emisor de la tarjeta.
  35: "4761739001010119D22122011758928889", // Datos adicionales - Información adicional sobre la tarjeta (Nº de tarjeta + fecha de caducidad + otros datos).
  41: "12345678", // Identificación del terminal - Número o código de identificación del terminal de punto de venta.
  42: "MOTITILL_000001", // Identificación del comerciante - Código único para identificar el comerciante.
  43: "My Terminal Business                    ", // Nombre del comerciante - Nombre del negocio asociado al terminal, relleno para cumplir con el tamaño.
  49: "404", // Código de moneda - Código de la moneda utilizada en la transacción (ej. 404 para pesos mexicanos).
  52: "7434F67813BAE545", // PIN cifrado - PIN de tarjeta cifrado, usado para autenticación segura.
  56: "1510", // Código de seguridad de la transacción - Información de seguridad relacionada.
  123: "91010151134C101", // Datos de seguimiento - Información adicional para la conciliación o seguimiento de la transacción.
  127: "000000800000000001927E1E5F7C0000000000000000500000000000000014A00000000310105C000128FF0061F379D43D5AEEBC8002800000000000000001E0302031F000203001406010A03A09000008CE0D0C840421028004880040417091180000014760BAC24959", // Datos adicionales personalizados - Espacio para incluir datos adicionales específicos del contexto o del sistema.
};

const staticMeta = "xxxxxx";
const isopack = new Main(data);
isopack.setMetadata(staticMeta);
// Create buffer that has static data
const buffer = isopack.getBufferMessage();
console.log(isopack.getMti());

const json = new Main().setMetadata(staticMeta).getIsoJSON(buffer, {});
