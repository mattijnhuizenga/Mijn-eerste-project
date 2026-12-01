// Jaarbedragen in euro's, percentages als fracties. Zie FISCAAL-MODEL.md voor bronnen.
const TaxParameters = (() => {
  const business = {
    minimumHours: 1225, partnerHours: [525, 875, 1225, 1750],
    partnerPayLimit: 5000, partnerRates: [.0125, .02, .03, .04],
    starter: 2123, exemption: .127
  };
  return {
    version: 1, checked: "2026-11-30",
    vat: { standard: .21, reduced: .09, zero: 0, exempt: 0 },
    years: {
      2026: {
        status: "Vastgesteld", limits: [38883, 78426], rates: [.3575, .3756, .495],
        deductionCap: .3756, general: { amount: 3115, start: 29736, end: 78426, slope: .06398 },
        // Per regel: ondergrens, basisbedrag bij die grens, helling.
        labour: [[0, 0, .08324], [11965, 996, .31009], [25845, 5300, .0195],
          [45592, 5685, -.06510], [132920, 0, 0]],
        fromBoundary: false, zvw: { rate: .0485, limit: 79409 },
        deductions: { ...business, self: 1200 }
      },
      2027: {
        status: "IB en kortingen: voorlopige aanslag. Zvw en zelfstandigenaftrek: vastgesteld.",
        parameterStatus: {
          limits: "Voorlopige aanslag", rates: "Voorlopige aanslag",
          general: "Voorlopige aanslag", labour: "Voorlopige aanslag", fromBoundary: "Voorlopige aanslag",
          deductionCap: "Raming op basis van tweede schijf voorlopige aanslag",
          zvw: "Vastgesteld", deductions: "Geldend recht", proposal: "Wetsvoorstel"
        },
        limits: [39337, 80819], rates: [.3584, .3802, .495], deductionCap: .3802,
        general: { amount: 3164, start: 30910, end: 80819, slope: .06340 },
        labour: [[0, 0, .08273], [12438, 1029, .30297], [26865, 5400, .01869],
          [47784, 5791, -.06510], [136740, 0, 0]],
        fromBoundary: true, zvw: { rate: .0502, limit: 82543 },
        deductions: { ...business, self: 900 },
        // Alleen toepassing in een expliciet gekozen voorstel-scenario.
        proposal: { starter: 10, partnerRates: [.0032, .005, .0075, .01] }
      }
    }
  };
})();
if (typeof module !== "undefined" && module.exports) module.exports = TaxParameters;
