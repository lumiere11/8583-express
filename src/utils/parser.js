const Iso8583 = require("iso_8583");

function parseMessage(rawBuffer) {
  try {
    const iso = new Iso8583(); // create empty instance
    const parsed = iso.getIsoJSON(rawBuffer); // unpack binary or hex buffer
    if (parsed.error) throw new Error(parsed.error);
    return parsed;
  } catch (err) {
    console.error("Parse error:", err.message);
    throw new Error("Invalid ISO8583 message");
  }
}

function buildMessage(fields) {
  try {
    const iso = new Iso8583(fields); // create message from JSON
    const packed = iso.getBufferMessage(); // includes 2-byte length header
    if (packed.error) throw new Error(packed.error);
    return packed;
  } catch (err) {
    console.error("Build error:", err.message);
    throw new Error("Failed to build ISO8583 message");
  }
}

module.exports = { parseMessage, buildMessage };
