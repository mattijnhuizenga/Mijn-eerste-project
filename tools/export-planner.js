// Werk uitsluitend met lokale bestanden of standaardinvoer. Zie FISCAAL-MODEL.md.
"use strict";
const { readFileSync } = require("node:fs");
const engine = require("../tax-engine");
const { version, checked, years, vat } = engine.parameters;

function csv(rows) {
  return rows.map(row => row.map(value => {
    const text = typeof value === "number" ? String(value).replace(".", ",") : String(value);
    return /[;"\r\n]/.test(text) ? '"' + text.replaceAll('"', '""') + '"' : text;
  }).join(";")).join("\n") + "\n";
}

function parameterTable() {
  const rows = [["versie", "controledatum", "jaar", "parameter", "waarde", "status"]];
  function add(year, path, value, status) {
    if (value !== null && typeof value === "object") {
      for (const [key, child] of Object.entries(value)) add(year, path + "." + key, child, status);
    } else {
      rows.push([version, checked, year, path, value, status]);
    }
  }
  for (const [year, rules] of Object.entries(years)) {
    add(year, "vat", vat, "Geldend recht");
    for (const [key, value] of Object.entries(rules)) {
      if (key !== "status" && key !== "parameterStatus") {
        add(year, key, value, rules.parameterStatus?.[key] ?? "Geldend recht");
      }
    }
  }
  return csv(rows);
}

function scenarioTable(input) {
  const rows = [["versie", "controledatum", "jaar", "metVoorstel", "winst", "zelfstandigenaftrek",
    "startersaftrek", "meewerkaftrek", "mkbVrijstelling", "belastbaar", "tariefcorrectie",
    "algemeneKorting", "arbeidskorting", "verrekendeKortingen", "ibNaKortingen", "zvw", "nettoJaar", "nettoMaand"]];
  if (!Array.isArray(input)) throw new TypeError("Verwacht een JSON-lijst van scenario’s");
  for (const { profit, year, proposal = false, eligible, starter, partnerHours, partnerPay } of input) {
    if (!Object.hasOwn(years, year)) throw new RangeError("Geef per regel een ondersteund jaar op");
    const r = engine.annual(profit, { year, proposal, eligible, starter, partnerHours, partnerPay });
    rows.push([version, checked, year, Boolean(proposal && years[year].proposal), r.profit,
      r.selfDeduction, r.starterDeduction, r.partnerDeduction, r.exemption, r.taxable, r.correction,
      r.generalCredit, r.labourCredit, r.usedCredits, r.tax, r.zvw, r.netYear, r.netMonth]);
  }
  return csv(rows);
}

try {
  switch (process.argv[2]) {
    case "json":
      process.stdout.write(JSON.stringify(engine.parameters, null, 2) + "\n");
      break;
    case "parameters":
      process.stdout.write(parameterTable());
      break;
    case "scenarios":
      process.stdout.write(scenarioTable(JSON.parse(readFileSync(0, "utf8"))));
      break;
    default:
      throw new Error("Gebruik: node tools/export-planner.js json|parameters|scenarios");
  }
} catch (error) {
  process.stderr.write(error.message + "\n");
  process.exitCode = 1;
}
