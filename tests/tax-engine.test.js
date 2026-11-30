"use strict";
const test = require("node:test");
const assert = require("node:assert/strict");
const { annual, compare, fromRate, hoursCriterion, requiredRate, vat } = require("../tax-engine");
const near = (actual, expected) => assert.ok(Math.abs(actual - expected) < 1e-7, actual + " ≠ " + expected);

test("Referentie 2026: €75 × 32 × 46, €3.000 kosten", () => {
  const r = fromRate(75, 1472, 3000);
  near(r.revenue, 110400);
  near(r.profit, 107400);
  near(r.selfDeduction, 1200);
  near(r.exemption, 13487.4);
  near(r.taxable, 92712.6);
  near(r.correction, 1753.67556);
  near(r.labourCredit, 1661.2992);
  near(r.generalCredit, 0);
  near(r.tax, 35917.26666);
  near(r.zvw, 3851.3365);
  near(r.netMonth, 5635.949736666667);
});
test("Verlies en weinig winst: geen negatieve IB of Zvw, startersuitzondering", () => {
  for (const year of [2026, 2027]) {
    const loss = annual(-1800, { year, partnerHours: 1800 });
    near(loss.selfDeduction, 0);
    near(loss.partnerDeduction, 0);
    near(loss.exemption, -228.6);
    near(loss.netYear, -1800);
    near(loss.usedCredits, 0);
    near(annual(0, { year }).netYear, 0);
    near(annual(750, { year }).selfDeduction, 750);
  }
  const r = annual(750, { starter: true });
  near(r.taxable, (750 - 3323) * .873);
  near(r.totalLevies, 0);
  const small = annual(6000);
  near(small.tax, 0);
  near(small.zvw, 4800 * .873 * .0485);
  near(small.grossTax, small.usedCredits);
});
test("Urencriterium: grens, grotendeels-eis en uitzondering op die eis", () => {
  for (const year of [2026, 2027]) {
    assert.equal(hoursCriterion(year, 1224, 0, true), false);
    assert.equal(hoursCriterion(year, 1225, 1224), true);
    assert.equal(hoursCriterion(year, 1225, 1225), false);
    assert.equal(hoursCriterion(year, 1225, 1500, true), true);
  }
  const r = annual(50000, { eligible: false, starter: true, partnerHours: 1800 });
  near(r.selfDeduction + r.starterDeduction + r.partnerDeduction, 0);
  near(r.exemption, 6350);
});
test("Alle meewerkgrenzen, partnerbeloning en de huidige/voorgestelde aftrek", () => {
  for (const [h, old, proposed] of [[524,0,0],[525,1250,320],[874,1250,320],
    [875,2000,500],[1224,2000,500],[1225,3000,750],[1749,3000,750],[1750,4000,1000]]) {
    const opts = { year: 2027, partnerHours: h, starter: true, partnerPay: 4999.99 };
    near(annual(100000, opts).partnerDeduction, old);
    near(annual(100000, { ...opts, proposal: true }).partnerDeduction, proposed);
    near(annual(100000, { ...opts, partnerPay: 5000 }).partnerDeduction, 0);
  }
  near(annual(100000, { year: 2027, starter: true }).starterDeduction, 2123);
  near(annual(100000, { year: 2027, proposal: true, starter: true }).starterDeduction, 10);
  near(annual(100000, { year: 2027 }).selfDeduction, 900);
});
for (const [year, first, second, low, middle, maxZvw, rateZvw] of [
  [2026,38883,78426,.3575,.3756,79409,.0485], [2027,39337,80819,.3584,.3802,82543,.0502]
]) {
  test(year + " schijven, gedeeltelijke tariefcorrectie en maximum Zvw", () => {
    for (const boundary of [first, second, maxZvw]) {
      for (const delta of [-.01,0,.01]) {
        const base = boundary + delta;
        const profit = base / .873;
        const result = annual(profit, { year, eligible: false });
        near(result.taxable, base);
        const expected = Math.min(base, first)*low
          + Math.min(Math.max(base-first,0), second-first)*middle + Math.max(base-second,0)*.495;
        near(result.bracketTax, expected);
        near(result.zvw, Math.min(base, maxZvw) * rateZvw);
      }
    }
    near(annual(second + 100, { year }).correction, 100 * (.495 - middle));
    near(annual(second - .01, { year }).correction, 0);
    const high = annual(300000, { year });
    near(high.correction, (high.exemption + high.selfDeduction) * (.495 - middle));
    near(high.usedCredits, 0);
  });
}
test("Algemene heffingskorting volgt de belastbare winst en de afbouwgrenzen", () => {
  for (const [year, start, end, amount, slope] of [[2026,29736,78426,3115,.06398],[2027,30910,80819,3164,.0634]]) {
    for (const base of [start-.01,start,start+.01,start+1000,end-.01,end,end+.01]) {
      const expected = Math.max(0,amount - Math.max(0,base-start)*slope);
      near(annual(base/.873,{ year, eligible:false }).generalCredit,expected);
    }
  }
});
test("Arbeidskorting: gepubliceerde ankers en percentages op winst vóór aftrek", () => {
  for (const [year,p,expected] of [
    [2026,11965,11965*.08324],[2026,11966,996+.31009],[2026,25845,996+13880*.31009],
    [2026,25846,5300+.0195],[2026,45592,5300+19747*.0195],[2026,45593,5685-.0651],
    [2026,132921,0],[2027,12437,12437*.08273],[2027,12438,1029],[2027,26865,5400],
    [2027,27000,5400+135*.01869],[2027,47784,5791],[2027,50000,5791-2216*.0651],
    [2027,136740,0]
  ]) near(annual(p, { year, starter:true }).labourCredit,expected);
});
test("Btw: vier factuurregimes, 0% en vrijstelling herkenbaar", () => {
  for (const [category, inclusive] of [["standard",121],["reduced",109],["zero",100],["exempt",100]]) {
    const result = vat(100,category);
    near(result.inclusive,inclusive);
    near(result.vatAmount,inclusive-100);
    assert.equal(result.category,category);
  }
});
test("Minimumtarief in hele centen: voorwaartse berekening en één cent lager", () => {
  for (const year of [2026,2027]) for (const starter of [true,false]) for (const eligible of [true,false]) {
    for (const target of [0,100,3250,7500,15000]) {
      const options = { year, starter, eligible, partnerHours: 1225, proposal: true };
      const r = requiredRate(target,1104,3500,options);
      assert.ok(r.netMonth >= target);
      assert.ok(fromRate(r.rate-.01,1104,3500,options).netMonth < target);
    }
  }
  near(requiredRate(3250,1104,3500).rate,46.10);
  near(requiredRate(0,1104,0).rate,0);
});
test("Minimale compensatie en een gunstiger jaarraming", () => {
  for (const full of [false,true]) {
    const opts = { starter:true,eligible:true,partnerHours:875,proposal:true };
    const r = compare(65000,1400,opts,full);
    near(r.difference,r.before.netYear-r.after.netYear);
    const next = { ...opts,year:full?2027:2026,deductionYear:2027 };
    assert.ok(annual(65000+r.increase*1400,next).netYear>=r.before.netYear);
    assert.ok(annual(65000+(r.increase-.01)*1400,next).netYear<r.before.netYear);
  }
  const favourable = compare(60000,1472,{},true);
  assert.ok(favourable.difference < 0);
  near(favourable.increase,0);
  near(compare(-1000,1400,{starter:true,proposal:true}).increase,0);
});
test("Onvolledige, onbekende en te grote invoer", () => {
  for (const action of [()=>annual(NaN),()=>annual(0,{year:2028}),()=>annual(0,{partnerHours:-1}),
    ()=>vat(10,"invalid"),()=>requiredRate(10,0,0),()=>fromRate(10,1,-1),()=>requiredRate(1e100,1,0)])
    assert.throws(action,RangeError);
});

test("Referentie 2027: starter, 525 partneruren en €60.000 winst in het voorstel", () => {
  const result = annual(60000, { year: 2027, starter: true, partnerHours: 525, proposal: true });
  near(result.partnerDeduction, 192);
  near(result.taxable, 51417.954);
  near(result.tax, 11832.0253944);
  near(result.zvw, 2581.1812908);
  near(result.netYear, 45586.7933148);
});

test("Tariefzoeken bij tabelsprongen komt overeen met uitputtend zoeken op centen", () => {
  for (const [year, anchors] of [[2026, [11965, 25845, 45592, 132920]], [2027, [12438, 26865, 47784, 136740]]]) {
    for (const anchor of anchors) {
      // Eén factureerbaar uur maakt ook verschillen van één cent in de jaarwinst zichtbaar.
      const goal = annual(anchor + .02, { year }).netMonth;
      let expectedCents = (anchor - 2) * 100;
      while (annual(expectedCents / 100, { year }).netMonth < goal && expectedCents < (anchor + 2) * 100)
        expectedCents++;
      near(requiredRate(goal, 1, 0, { year }).rate, expectedCents / 100);
    }
  }
});
