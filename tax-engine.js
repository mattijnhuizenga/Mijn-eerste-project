// Pure functies. In de browser eerst tax-parameters.js laden. Geen DOM of netwerk nodig.
const TaxEngine = ((parameters) => {
  "use strict";

  function number(value, name, minimum = -Infinity) {
    if (!Number.isFinite(value) || value < minimum) throw new RangeError(name);
    return value;
  }

  function checkFlag(value, name) {
    if (typeof value !== "boolean") throw new TypeError(name + " moet true of false zijn");
  }

  function rulesFor(year) {
    const rules = parameters.years[year];
    if (!Object.prototype.hasOwnProperty.call(parameters.years, year)) throw new RangeError("Onbekend belastingjaar");
    return rules;
  }

  function hoursCriterion(year, businessHours, otherHours, newEntrepreneur = false) {
    checkFlag(newEntrepreneur, "Uitzondering grotendeels-eis");
    const { minimumHours } = rulesFor(year).deductions;
    number(businessHours, "Ondernemersuren", 0);
    number(otherHours, "Overige werkuren", 0);
    return businessHours >= minimumHours && (newEntrepreneur || businessHours > otherHours);
  }

  function vat(amount, category = "standard") {
    number(amount, "Bedrag exclusief btw", 0);
    if (!Object.prototype.hasOwnProperty.call(parameters.vat, category)) throw new RangeError("Btw-categorie");
    const vatAmount = amount * parameters.vat[category];
    return { category, vatAmount, inclusive: amount + vatAmount };
  }

  function workCredit(profit, rules) {
    let band = rules.labour[0];
    for (const row of rules.labour.slice(1)) {
      if (rules.fromBoundary ? profit < row[0] : profit <= row[0]) break;
      band = row;
    }
    return Math.max(0, band[1] + (profit - band[0]) * band[2]);
  }

  // deductionYear mag afwijken voor een vergelijking uitsluitend van de ondernemersaftrek.
  function annual(profit, { year = 2026, deductionYear = year, proposal = false,
    eligible = true, starter = false, partnerHours = 0, partnerPay = 0, salary = 0, zvwWages = salary, withholding = 0, entrepreneur = true } = {}) {
    number(profit, "Jaarwinst");
    checkFlag(eligible, "Urencriterium");
    checkFlag(starter, "Startersaftrek");
    checkFlag(proposal, "Wetsvoorstel");
    number(partnerHours, "Meegewerkte uren", 0);
    number(partnerPay, "Arbeidsbeloning partner", 0);
    const rules = rulesFor(year);
    const businessYear = rulesFor(deductionYear);
    const business = proposal && businessYear.proposal
      ? { ...businessYear.deductions, ...businessYear.proposal } : businessYear.deductions;
    number(salary, "Fiscaal loon", 0);
    number(zvwWages, "Loon Zvw", 0);
    number(withholding, "Loonheffing", 0);
    checkFlag(entrepreneur, "IB-ondernemer");
    eligible = eligible && entrepreneur;
    const positive = Math.max(0, profit);
    const selfDeduction = eligible ? (starter ? business.self : Math.min(positive, business.self)) : 0;
    const starterDeduction = eligible && starter ? business.starter : 0;
    let partnerRate = 0;
    if (eligible && partnerPay < business.partnerPayLimit) {
      business.partnerHours.forEach((threshold, i) => {
        if (partnerHours >= threshold) partnerRate = business.partnerRates[i];
      });
    }
    const partnerDeduction = positive * partnerRate;
    const deduction = selfDeduction + starterDeduction + partnerDeduction;
    const exemption = entrepreneur ? (profit - deduction) * business.exemption : 0;
    const taxable = profit - deduction - exemption;
    const base = Math.max(0, taxable + salary);
    const [first, second] = rules.limits;
    const [low, middle, top] = rules.rates;
    const bracketTax = Math.min(base, first) * low
      + Math.max(0, Math.min(base, second) - first) * middle + Math.max(0, base - second) * top;
    const capped = Math.min(Math.max(0, deduction + exemption), Math.max(0, profit + salary - second));
    const correction = capped * (top - rules.deductionCap);
    const grossTax = bracketTax + correction;
    const general = rules.general;
    const generalCredit = (rules.fromBoundary ? base >= general.end : base > general.end) ? 0
      : Math.max(0, general.amount - Math.max(0, base - general.start) * general.slope);
    const labourCredit = workCredit(Math.max(0, profit + salary), rules);
    const usedCredits = Math.min(grossTax, generalCredit + labourCredit);
    const tax = grossTax - usedCredits;
    const zvw = Math.min(Math.max(0, taxable), Math.max(0, rules.zvw.limit - zvwWages)) * rules.zvw.rate;
    const totalLevies = tax + zvw;
    const netYear = profit + salary - totalLevies;
    const settlement = totalLevies - withholding;
    return { settlement, profit, selfDeduction, starterDeduction, partnerDeduction, exemption, taxable, bracketTax,
      correction, grossTax, generalCredit, labourCredit, usedCredits, tax, zvw, totalLevies,
      netYear, netMonth: netYear / 12 };
  }

  function fromRate(rate, annualHours, costs, options) {
    number(rate, "Uurtarief", 0);
    number(annualHours, "Declarabele uren", 0);
    number(costs, "Kosten", 0);
    const revenue = rate * annualHours;
    return { revenue, ...annual(revenue - costs, options) };
  }

  // Basiswinst kan negatief zijn (kosten) of positief (tariefverhoging bij bestaande winst).
  function minimumCents(targetNet, baseProfit, hours, options, periodsPerYear = 1) {
    number(targetNet, "Netto doel");
    number(hours, "Declarabele uren", Number.MIN_VALUE);
    const reaches = (cents) => annual(baseProfit + (cents / 100) * hours, options).netYear / periodsPerYear >= targetNet;
    if (reaches(0)) return 0;
    let high = Math.max(1, Math.ceil((targetNet * periodsPerYear - baseProfit) / hours * 100));
    while (Number.isSafeInteger(high) && !reaches(high)) high *= 2;
    if (!Number.isSafeInteger(high)) throw new RangeError("Tarief buiten het centenbereik");

    // De gepubliceerde basisbedragen voor de arbeidskorting zijn afgerond.
    // Zoek binnen elke lineaire tak zodat een sprong bij een grens geen lagere oplossing verbergt.
    const ends = [];
    for (const [threshold] of rulesFor(options.year ?? 2026).labour.slice(1)) {
      const at = Math.floor((threshold - (options.salary ?? 0) - baseProfit) / hours * 100);
      for (const end of [at - 1, at, at + 1]) {
        if (end >= 0 && end < high) ends.push(end);
      }
    }
    ends.push(high);
    let low = 0;
    for (let end of ends) {
      if (end < low) continue;
      if (reaches(end)) {
        while (low < end) {
          const mid = low + Math.floor((end - low) / 2);
          if (reaches(mid)) end = mid;
          else low = mid + 1;
        }
        return low;
      }
      low = end + 1;
    }
    throw new RangeError("Onbereikbaar netto jaardoel");
  }

  function requiredRate(netMonth, annualHours, costs, options = {}) {
    number(netMonth, "Netto maanddoel", 0);
    number(costs, "Kosten", 0);
    const cents = minimumCents(netMonth, -costs, annualHours, options, 12);
    const rate = cents / 100;
    return { rate, ...fromRate(rate, annualHours, costs, options) };
  }

  function compare(profit, hours, options = {}, fullYear = false) {
    checkFlag(fullYear, "Volledige jaarraming");
    const before = annual(profit, { ...options, year: 2026, deductionYear: 2026, proposal: false });
    const next = { ...options, year: fullYear ? 2027 : 2026, deductionYear: 2027 };
    const after = annual(profit, next);
    const difference = after.totalLevies - before.totalLevies;
    const increase = minimumCents(before.netYear, profit, hours, next) / 100;
    return { before, after, difference, increase };
  }

  return { parameters, hoursCriterion, vat, annual, fromRate, requiredRate, compare };
})(typeof module !== "undefined" && module.exports ? require("./tax-parameters.js") : TaxParameters);
if (typeof module !== "undefined" && module.exports) module.exports = TaxEngine;
