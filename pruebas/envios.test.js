const test = require("node:test");
const assert = require("node:assert/strict");
const { costoEnvio } = require("../api/envios");

test("cobra envío por debajo de 40", () => assert.equal(costoEnvio(10), 4.99));
test("el envío es gratis desde 40", () => assert.equal(costoEnvio(40), 0));
test("rechaza un total negativo", () => assert.throws(() => costoEnvio(-1)));
