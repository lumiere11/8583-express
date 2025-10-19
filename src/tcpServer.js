const net = require("net");
const { processIsoMessage } = require("./services/iso8583Service");
const winston = require("winston");

// Logger setup
const logger = winston.createLogger({
  level: "info",
  format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.simple(),
  ),
  transports: [new winston.transports.Console()],
});

// TCP server
const server = net.createServer((socket) => {
  const clientAddress = `${socket.remoteAddress}:${socket.remotePort}`;
  logger.info(`Client connected: ${clientAddress}`);

  socket.on("data", (data) => {
    try {
      logger.info(`Received from ${clientAddress}: ${data.toString("hex")}`);
      let raw = data;
      if (/^[0-9A-Fa-f]+$/.test(data.toString().trim())) {
        raw = Buffer.from(data.toString().trim(), "hex");
      }
      const response = processIsoMessage(raw);
      socket.write(response);
      logger.info(`Response sent to ${clientAddress}`);
    } catch (err) {
      logger.error(`Error: ${err.message}`);
      socket.write(Buffer.from("ISO8583_ERROR"));
    }
  });

  socket.on("close", () =>
    logger.info(`Client disconnected: ${clientAddress}`),
  );
  socket.on("error", (err) => logger.error(`Socket error: ${err.message}`));
});

server.listen(5000, () =>
  logger.info("TCP ISO8583 Server running on port 5000"),
);
