const { parseMessage, buildMessage } = require("../utils/parser");

function processIsoMessage(rawMessage) {
  const parsed = parseMessage(rawMessage);
  console.log("DEBUG parsed:", parsed);
  if (parsed[0] !== "0800") throw new Error("Unsupported MTI");
  const responseFields = {
    0: "0810",
    39: "00", // success
    7: parsed[7],
    11: parsed[11],
  };
  return buildMessage(responseFields);
}

module.exports = { processIsoMessage };
