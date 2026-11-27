import { addDays, addMonths, addYears, differenceInDays, differenceInMonths, differenceInYears, format, parseISO } from 'date-fns';

export type CalculatorValue = number | string;

export interface CalculatorField {
  key: string
  label: string
  type: 'number' | 'date' | 'time' | 'select'
  default: CalculatorValue
  options?: string[]
  unit?: string
  min?: number
  step?: number | 'any'
}

export interface CalculatorResult {
  value: string
  details?: string[]
}

export interface CalculatorConfig {
  title: string
  resultLabel: string
  fields: CalculatorField[]
  compute: (values: Record<string, CalculatorValue>) => CalculatorResult
}

const n = (values: Record<string, CalculatorValue>, key: string) => Number(values[key]) || 0;
const fmt = (value: number) => value.toLocaleString(undefined, { maximumFractionDigits: 2 });
function validDate(value: CalculatorValue) {
  const date = parseISO(String(value));
  return Number.isNaN(date.getTime()) ? null : date;
}

const lengthToMeters: Record<string, number> = {
  mm: 0.001,
  cm: 0.01,
  m: 1,
  km: 1000,
  in: 0.0254,
  ft: 0.3048,
  yd: 0.9144,
  mi: 1609.344,
};

const volumeToLiters: Record<string, number> = {
  ml: 0.001,
  l: 1,
  m3: 1000,
  tsp: 0.00492892,
  tbsp: 0.0147868,
  floz: 0.0295735,
  cup: 0.236588,
  pt: 0.473176,
  qt: 0.946353,
  gal: 3.78541,
};

const weightToKg: Record<string, number> = {
  mg: 0.000001,
  g: 0.001,
  kg: 1,
  t: 1000,
  oz: 0.0283495,
  lb: 0.453592,
  st: 6.35029,
};

function loanPayment(principal: number, annualRate: number, months: number) {
  const rate = annualRate / 100 / 12;
  if (months <= 0) {
    return 0;
  }
  if (rate === 0) {
    return principal / months;
  }
  return principal * rate / (1 - (1 + rate) ** -months);
}

function dateInput(key: string, label: string, def: string): CalculatorField {
  return { key, label, type: 'date', default: def };
}

function numberInput(key: string, label: string, def: number, unit?: string, min = 0): CalculatorField {
  return { key, label, type: 'number', default: def, unit, min, step: 'any' };
}

function selectInput(key: string, label: string, options: string[], def = options[0]): CalculatorField {
  return { key, label, type: 'select', default: def, options };
}

export const calculatorConfigs: Record<string, CalculatorConfig> = {
  '/calculator/age-calculator': {
    title: 'Age calculator',
    resultLabel: 'Your age',
    fields: [dateInput('dob', 'Date of birth', '1995-06-15')],
    compute: (values) => {
      const dob = validDate(values.dob);
      if (!dob) {
        return { value: '—' };
      }
      const now = new Date();
      const years = differenceInYears(now, dob);
      const months = differenceInMonths(now, dob) - years * 12;
      const days = differenceInDays(now, addMonths(addYears(dob, years), months));
      return {
        value: `${years} years`,
        details: [`${years} years, ${months} months, ${days} days`, `Born on ${format(dob, 'MMMM d, yyyy')}`],
      };
    },
  },

  '/calculator/bmi-calculator': {
    title: 'BMI calculator',
    resultLabel: 'Body Mass Index',
    fields: [numberInput('weight', 'Weight', 70, 'kg'), numberInput('height', 'Height', 175, 'cm')],
    compute: (values) => {
      const height = n(values, 'height') / 100;
      const bmi = height > 0 ? n(values, 'weight') / height ** 2 : 0;
      const category = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Normal weight' : bmi < 30 ? 'Overweight' : 'Obese';
      return { value: fmt(bmi), details: [category, 'BMI = weight (kg) / height (m)²'] };
    },
  },

  '/calculator/body-fat-calculator': {
    title: 'Body fat calculator',
    resultLabel: 'Body fat',
    fields: [
      numberInput('weight', 'Weight', 70, 'kg'),
      numberInput('height', 'Height', 175, 'cm'),
      numberInput('age', 'Age', 30, 'years', 1),
      selectInput('gender', 'Gender', ['male', 'female']),
    ],
    compute: (values) => {
      const height = n(values, 'height') / 100;
      const bmi = height > 0 ? n(values, 'weight') / height ** 2 : 0;
      const bodyFat = Math.max(0, 1.2 * bmi + 0.23 * n(values, 'age') - 10.8 * (values.gender === 'male' ? 1 : 0) - 5.4);
      return { value: `${fmt(bodyFat)}%`, details: ['Estimated with the Deurenberg formula', `BMI: ${fmt(bmi)}`] };
    },
  },

  '/calculator/calories-calculator': {
    title: 'Calories calculator',
    resultLabel: 'Daily calories',
    fields: [
      numberInput('weight', 'Weight', 70, 'kg'),
      numberInput('height', 'Height', 175, 'cm'),
      numberInput('age', 'Age', 30, 'years', 1),
      selectInput('gender', 'Gender', ['male', 'female']),
      selectInput('activity', 'Activity', ['sedentary', 'light', 'moderate', 'active', 'very active']),
    ],
    compute: (values) => {
      const bmr = 10 * n(values, 'weight') + 6.25 * n(values, 'height') - 5 * n(values, 'age') + (values.gender === 'male' ? 5 : -161);
      const multipliers: Record<string, number> = { 'sedentary': 1.2, 'light': 1.375, 'moderate': 1.55, 'active': 1.725, 'very active': 1.9 };
      const calories = bmr * (multipliers[String(values.activity)] ?? 1.2);
      return { value: `${fmt(Math.round(calories))} kcal/day`, details: [`BMR: ${fmt(Math.round(bmr))} kcal/day`, 'Mifflin-St Jeor equation'] };
    },
  },

  '/calculator/electricity-calculator': {
    title: 'Electricity calculator',
    resultLabel: 'Estimated cost',
    fields: [
      numberInput('usage', 'Usage', 300, 'kWh'),
      numberInput('rate', 'Rate', 0.18, 'per kWh'),
      numberInput('fixed', 'Fixed fee', 10, 'currency'),
    ],
    compute: values => ({
      value: fmt(n(values, 'usage') * n(values, 'rate') + n(values, 'fixed')),
      details: [`Energy cost: ${fmt(n(values, 'usage') * n(values, 'rate'))}`, `Fixed fee: ${fmt(n(values, 'fixed'))}`],
    }),
  },

  '/calculator/length-calculator': {
    title: 'Length calculator',
    resultLabel: 'Converted length',
    fields: [
      numberInput('value', 'Value', 1),
      selectInput('from', 'From', Object.keys(lengthToMeters), 'm'),
      selectInput('to', 'To', Object.keys(lengthToMeters), 'ft'),
    ],
    compute: (values) => {
      const meters = n(values, 'value') * (lengthToMeters[String(values.from)] ?? 1);
      const result = meters / (lengthToMeters[String(values.to)] ?? 1);
      return { value: `${fmt(result)} ${values.to}`, details: [`${fmt(n(values, 'value'))} ${values.from} = ${fmt(meters)} m`] };
    },
  },

  '/calculator/loan-calculator': {
    title: 'Loan calculator',
    resultLabel: 'Monthly payment',
    fields: [
      numberInput('amount', 'Loan amount', 10000, 'currency'),
      numberInput('rate', 'Annual interest', 8, '%'),
      numberInput('months', 'Term', 36, 'months', 1),
    ],
    compute: (values) => {
      const payment = loanPayment(n(values, 'amount'), n(values, 'rate'), n(values, 'months'));
      return {
        value: fmt(payment),
        details: [`Total payment: ${fmt(payment * n(values, 'months'))}`, `Total interest: ${fmt(payment * n(values, 'months') - n(values, 'amount'))}`],
      };
    },
  },

  '/calculator/mortgage-calculator': {
    title: 'Mortgage calculator',
    resultLabel: 'Monthly payment',
    fields: [
      numberInput('price', 'Property price', 250000, 'currency'),
      numberInput('down', 'Down payment', 50000, 'currency'),
      numberInput('rate', 'Annual interest', 5, '%'),
      numberInput('years', 'Term', 30, 'years', 1),
    ],
    compute: (values) => {
      const principal = Math.max(0, n(values, 'price') - n(values, 'down'));
      const months = n(values, 'years') * 12;
      const payment = loanPayment(principal, n(values, 'rate'), months);
      return {
        value: fmt(payment),
        details: [`Loan amount: ${fmt(principal)}`, `Total interest: ${fmt(payment * months - principal)}`],
      };
    },
  },

  '/calculator/ovulation-calculator': {
    title: 'Ovulation calculator',
    resultLabel: 'Estimated ovulation',
    fields: [dateInput('lastPeriod', 'First day of last period', '2026-11-01'), numberInput('cycle', 'Cycle length', 28, 'days', 20)],
    compute: (values) => {
      const start = validDate(values.lastPeriod);
      if (!start) {
        return { value: '—' };
      }
      const cycle = Math.max(20, n(values, 'cycle'));
      let ovulation = addDays(start, cycle - 14);
      const today = new Date();
      while (ovulation < today) {
        ovulation = addDays(ovulation, cycle);
      }
      return {
        value: format(ovulation, 'MMMM d, yyyy'),
        details: [`Fertile window: ${format(addDays(ovulation, -5), 'MMM d')} – ${format(addDays(ovulation, 1), 'MMM d, yyyy')}`, 'Based on a regular cycle'],
      };
    },
  },

  '/calculator/patio-calculator': {
    title: 'Patio calculator',
    resultLabel: 'Patio area',
    fields: [
      numberInput('length', 'Length', 5, 'm'),
      numberInput('width', 'Width', 4, 'm'),
      numberInput('price', 'Cost per m²', 45, 'currency'),
    ],
    compute: (values) => {
      const area = n(values, 'length') * n(values, 'width');
      return { value: `${fmt(area)} m²`, details: [`Estimated cost: ${fmt(area * n(values, 'price'))}`] };
    },
  },

  '/calculator/paypal-fee-calculator': {
    title: 'PayPal fee calculator',
    resultLabel: 'Fee',
    fields: [numberInput('amount', 'Transaction amount', 100, 'currency')],
    compute: (values) => {
      const fee = n(values, 'amount') * 0.029 + 0.3;
      return { value: fmt(fee), details: [`You receive: ${fmt(Math.max(0, n(values, 'amount') - fee))}`, '2.9% + 0.30 estimate'] };
    },
  },

  '/calculator/sales-tax-calculator': {
    title: 'Sales tax calculator',
    resultLabel: 'Total',
    fields: [numberInput('amount', 'Amount', 100, 'currency'), numberInput('rate', 'Tax rate', 8, '%')],
    compute: (values) => {
      const tax = n(values, 'amount') * n(values, 'rate') / 100;
      return { value: fmt(n(values, 'amount') + tax), details: [`Tax: ${fmt(tax)}`] };
    },
  },

  '/calculator/speed-calculator': {
    title: 'Speed calculator',
    resultLabel: 'Speed',
    fields: [numberInput('distance', 'Distance', 100, 'km'), numberInput('hours', 'Time', 2, 'hours')],
    compute: values => ({
      value: `${fmt(n(values, 'hours') > 0 ? n(values, 'distance') / n(values, 'hours') : 0)} km/h`,
      details: [`Distance: ${fmt(n(values, 'distance'))} km`, `Time: ${fmt(n(values, 'hours'))} hours`],
    }),
  },

  '/calculator/stripe-fee-calculator': {
    title: 'Stripe fee calculator',
    resultLabel: 'Fee',
    fields: [numberInput('amount', 'Transaction amount', 100, 'currency')],
    compute: (values) => {
      const fee = n(values, 'amount') * 0.029 + 0.3;
      return { value: fmt(fee), details: [`You receive: ${fmt(Math.max(0, n(values, 'amount') - fee))}`, '2.9% + 0.30 estimate'] };
    },
  },

  '/calculator/tile-calculator': {
    title: 'Tile calculator',
    resultLabel: 'Tiles needed',
    fields: [
      numberInput('area', 'Area', 20, 'm²'),
      numberInput('width', 'Tile width', 30, 'cm'),
      numberInput('height', 'Tile height', 30, 'cm'),
      numberInput('waste', 'Waste', 10, '%'),
    ],
    compute: (values) => {
      const tileArea = (n(values, 'width') / 100) * (n(values, 'height') / 100);
      const tiles = tileArea > 0 ? n(values, 'area') * (1 + n(values, 'waste') / 100) / tileArea : 0;
      return { value: fmt(Math.ceil(tiles)), details: [`Tile area: ${fmt(tileArea)} m²`, `Includes ${fmt(n(values, 'waste'))}% waste`] };
    },
  },

  '/calculator/time-calculator': {
    title: 'Time calculator',
    resultLabel: 'Result',
    fields: [
      { key: 'start', label: 'Start time', type: 'time', default: '09:00' },
      selectInput('operation', 'Operation', ['add', 'subtract']),
      numberInput('hours', 'Hours', 2, 'hours'),
      numberInput('minutes', 'Minutes', 30, 'minutes'),
    ],
    compute: (values) => {
      const [hours, minutes] = String(values.start).split(':').map(Number);
      const offset = (n(values, 'hours') * 60 + n(values, 'minutes')) * (values.operation === 'subtract' ? -1 : 1);
      const total = ((hours || 0) * 60 + (minutes || 0) + offset + 1440) % 1440;
      return {
        value: `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`,
        details: [`${values.operation} ${fmt(n(values, 'hours'))}h ${fmt(n(values, 'minutes'))}m`],
      };
    },
  },

  '/calculator/vat-calculator': {
    title: 'VAT calculator',
    resultLabel: 'Total',
    fields: [numberInput('amount', 'Net amount', 100, 'currency'), numberInput('rate', 'VAT rate', 20, '%')],
    compute: (values) => {
      const vat = n(values, 'amount') * n(values, 'rate') / 100;
      return { value: fmt(n(values, 'amount') + vat), details: [`VAT: ${fmt(vat)}`] };
    },
  },

  '/calculator/volume-calculator': {
    title: 'Volume calculator',
    resultLabel: 'Converted volume',
    fields: [
      numberInput('value', 'Value', 1),
      selectInput('from', 'From', Object.keys(volumeToLiters), 'l'),
      selectInput('to', 'To', Object.keys(volumeToLiters), 'gal'),
    ],
    compute: (values) => {
      const liters = n(values, 'value') * (volumeToLiters[String(values.from)] ?? 1);
      const result = liters / (volumeToLiters[String(values.to)] ?? 1);
      return { value: `${fmt(result)} ${values.to}`, details: [`${fmt(n(values, 'value'))} ${values.from} = ${fmt(liters)} L`] };
    },
  },

  '/calculator/weight-calculator': {
    title: 'Weight calculator',
    resultLabel: 'Converted weight',
    fields: [
      numberInput('value', 'Value', 1),
      selectInput('from', 'From', Object.keys(weightToKg), 'kg'),
      selectInput('to', 'To', Object.keys(weightToKg), 'lb'),
    ],
    compute: (values) => {
      const kg = n(values, 'value') * (weightToKg[String(values.from)] ?? 1);
      const result = kg / (weightToKg[String(values.to)] ?? 1);
      return { value: `${fmt(result)} ${values.to}`, details: [`${fmt(n(values, 'value'))} ${values.from} = ${fmt(kg)} kg`] };
    },
  },
};
