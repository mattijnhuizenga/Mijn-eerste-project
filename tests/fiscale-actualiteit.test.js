"use strict";

const assert = require("node:assert/strict");
const test = require("node:test");
const TaxEngine = require("../tax-engine.js");

function closeTo(actual, expected) {
  assert.ok(Math.abs(actual - expected) < 0.000001, `${actual} ≠ ${expected}`);
}

test("Vastgestelde zelfstandigenaftrek en startersaftrek horen bij het belastingjaar", () => {
  for (const [year, self, extra] of [[2026, 1200, 2123], [2027, 900, 10]]) {
    const starter = TaxEngine.annual(40000, { year, starter: true });
    assert.equal(starter.selfDeduction, self);
    assert.equal(starter.starterDeduction, extra);
    assert.equal(TaxEngine.annual(40000, { year, starter: true, eligible: false }).starterDeduction, 0);
    assert.equal(TaxEngine.annual(40000, { year, starter: true, entrepreneur: false }).selfDeduction, 0);
  }
  assert.equal(TaxEngine.annual(600, { year: 2027 }).selfDeduction, 600);
  assert.equal(TaxEngine.annual(600, { year: 2027, starter: true }).selfDeduction, 900);
});

test("Meewerkaftrek 2027 volgt de vier wettelijke percentages en urengrenzen", () => {
  const cases = [[524, 0], [525, 128], [874, 128], [875, 200],
    [1224, 200], [1225, 300], [1749, 300], [1750, 400]];
  for (const [partnerHours, deduction] of cases) {
    closeTo(TaxEngine.annual(40000, { year: 2027, partnerHours }).partnerDeduction, deduction);
  }
  assert.equal(TaxEngine.annual(40000, { year: 2027, partnerHours: 1750, partnerPay: 5000 }).partnerDeduction, 0);
  assert.equal(TaxEngine.annual(40000, { year: 2026, partnerHours: 525 }).partnerDeduction, 500);
});

test("2027 voorbeeld met starters- en meewerkaftrek verwerkt mkb, schijven en Zvw", () => {
  const r = TaxEngine.annual(40000, { year: 2027, starter: true, partnerHours: 525 });
  closeTo(r.exemption, 4948.174);
  closeTo(r.taxable, 34013.826);
  closeTo(r.bracketTax, 12190.5552384);
  closeTo(r.generalCredit, 2967.2174316);
  closeTo(r.labourCredit, 5645.49315);
  closeTo(r.tax, 3577.8446568);
  closeTo(r.zvw, 1707.4940652);
  closeTo(r.netMonth, 2892.8884398333);
});

test("Zvw-plafond bij loon en tariefbeperking bij hoge box 1-grondslag", () => {
  const r = TaxEngine.annual(100000, { year: 2027, salary: 80000, zvwWages: 80000, withholding: 22000 });
  closeTo(r.zvw, 2543 * .0502);
  closeTo(r.settlement, r.tax + r.zvw - 22000);
  closeTo(r.correction, (r.selfDeduction + r.exemption) * (.495 - .3802));
});

test("Vergelijker houdt 2026-schijven in aftrekmodus en gebruikt dezelfde aftrek in beide modi", () => {
  const opts = { starter: true, partnerHours: 525 };
  const deductions = TaxEngine.compare(40000, 1200, opts);
  const years = TaxEngine.compare(40000, 1200, opts, true);
  assert.equal(deductions.before.starterDeduction, 2123);
  assert.equal(deductions.after.starterDeduction, 10);
  assert.equal(years.after.starterDeduction, 10);
  closeTo(deductions.after.bracketTax, 34013.826 * .3575);
  closeTo(years.after.bracketTax, 34013.826 * .3584);
});

test("Het 2027-uurtarief haalt het netto doel vanaf de eerste hele cent", () => {
  const options = { year: 2027, starter: true, partnerHours: 875 };
  const result = TaxEngine.requiredRate(3250, 1200, 3000, options);
  assert.equal(result.starterDeduction, 10);
  assert.ok(result.netMonth >= 3250);
  assert.ok(TaxEngine.fromRate(result.rate - 0.01, 1200, 3000, options).netMonth < 3250);
});

test("Controlebedragen voor de homepage 2026 en het 2027-plannervoorbeeld blijven gelijk", () => {
  closeTo(TaxEngine.fromRate(75, 1472, 3000).netMonth, 5635.9497366667);
  const example = TaxEngine.annual(30000, { year: 2027, salary: 32000, eligible: false });
  closeTo(example.tax, 14966.305);
});
