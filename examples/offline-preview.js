import 'reflect-metadata';
import { CalculatorModel } from '../js/model.js';
import { CalculatorView } from '../js/view.js';
import { CalculatorController } from '../js/controller.js';

// Demo-only estimates: no Affirm API, credentials, or network requests.
function paymentCents(amountCents, apr, months) {
  const rate = apr / 12;
  return Math.round(rate === 0 ? amountCents / months
    : amountCents * rate / (1 - (1 + rate) ** -months));
}
if (paymentCents(150000, 0, 12) !== 12500
    || paymentCents(150000, 0.10, 12) !== 13187) {
  throw new Error('Offline demo payment check failed');
}
const estimates = {
  async getEstimates(amountCents, plans) {
    return plans.map(({ apr, months }) => {
      const payment = paymentCents(amountCents, apr, months);
      return { apr, months, payment, aprString: String(apr * 100),
        paymentString: (payment / 100).toFixed(2),
        disclosure: `Offline demo only: ${apr * 100}% over ${months} months` };
    });
  },
};
const controller = new CalculatorController(
  new CalculatorModel(), new CalculatorView(), estimates,
);
controller.initialize({
  initialPurchaseAmount: 1500,
  initialSelectedApr: 0.10,
  plans: [0, 0.10, 0.20, 0.30].flatMap(apr =>
    [12, 24, 36].map(months => ({ apr, months }))),
}, { title: 'Offline calculator demo',
  subtitle: 'Illustrative payments only — not an Affirm offer or quote.' })
  .catch(error => {
    document.querySelector('#affirm-apr-calculator').textContent =
      'Demo could not load. See the browser console.';
    console.error(error);
  });
