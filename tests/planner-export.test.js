"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { spawnSync } = require("node:child_process");
const path = require("node:path");
const engine = require("../tax-engine");

function run(format, input = "") {
  return spawnSync(process.execPath, [path.join(__dirname, "../tools/export-planner.js"), format],
    { encoding: "utf8", timeout: 5000, input });
}

test("JSON-export behoudt de volledige jaartabellen en hun status", () => {
  const result = run("json");
  assert.equal(result.status, 0);
  assert.deepEqual(JSON.parse(result.stdout), engine.parameters);
});

test("Nederlands parameterbestand onderscheidt basis, voorlopige cijfers en voorstellen", () => {
  const result = run("parameters");
  assert.equal(result.status, 0);
  assert.match(result.stdout, /2027;zvw.rate;0,0502;Vastgesteld/);
  assert.match(result.stdout, /2027;rates.1;0,3802;Voorlopige aanslag/);
  assert.match(result.stdout, /2027;deductions.starter;2123;Geldend recht/);
  assert.match(result.stdout, /2027;proposal.starter;10;Wetsvoorstel/);
  assert.match(result.stdout, /2027;proposal.partnerRates.0;0,0032;Wetsvoorstel/);
});

test("Scenario-export geeft de referentiebedragen van het webmodel", () => {
  const input = [{ year: 2026, profit: 107400 }, { year: 2027, profit: -3500, starter: true, proposal: true }];
  const result = run("scenarios", JSON.stringify(input));
  assert.equal(result.status, 0);
  const [keys, ...lines] = result.stdout.trim().split("\n").map(line => line.split(";"));
  assert.equal(lines.length, 2);
  lines.forEach((values, i) => {
    const { year, profit, starter, proposal } = input[i];
    const expected = engine.annual(profit, { year, starter, proposal });
    assert.equal(Number(values[keys.indexOf("nettoJaar")].replace(",", ".")), expected.netYear);
    assert.equal(values[keys.indexOf("metVoorstel")], String(Boolean(proposal)));
  });
});

test("Onbekend jaar en onjuist getypeerde schakelaars geven geen gedeeltelijke export", () => {
  for (const data of [[{ profit: 100, year: 2099 }], [{ profit: 100, year: 2027, starter: "false" }]]) {
    const r = run("scenarios", JSON.stringify([{ profit: 0, year: 2026 }, ...data]));
    assert.equal(r.status, 1);
    assert.equal(r.stdout, "");
  }
});
