const { processIsoMessage } = require("../src/services/iso8583Service");

test("processes 0800 message correctly", () => {
  const request = "080082200000000000000000000000";
  const response = processIsoMessage(request);
  expect(response).toBeInstanceOf(Buffer);
});
