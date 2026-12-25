import React, { useEffect, useState } from 'react';

// Made-up sample data. The checks below really run in the browser.
const samples = [
  {
    name: 'Rollover',
    notice: 'Sample Borrower A requests a rollover of USD 5,000,000 on Facility B, value date 14 January 2027, for 3 months.',
    record: { facility: 'B', currency: 'USD', outstanding: 5000000 },
  },
  {
    name: 'Repayment with a break',
    notice: 'Sample Borrower B will make a repayment of EUR 2,500,000 on Facility A, value date 20 January 2027.',
    record: { facility: 'A', currency: 'EUR', outstanding: 2000000 },
  },
  {
    name: 'Drawdown',
    notice: 'Sample Borrower C requests a drawdown of GBP 1,200,000 on Facility C, value date 2 February 2027, for 1 month.',
    record: { facility: 'C', currency: 'GBP', outstanding: 3400000 },
  },
];

function run({ notice, record }) {
  const type = notice.match(/rollover|repayment|drawdown/i)[0].toLowerCase();
  const [, currency, raw] = notice.match(/(USD|EUR|GBP) ([\d,]+)/);
  const amount = Number(raw.replace(/,/g, ''));
  const facility = notice.match(/Facility (\w)/)[1];
  const date = notice.match(/value date (\d+ \w+ \d{4})/)[1];
  const fields = [['Type', type], ['Amount', `${currency} ${raw}`], ['Facility', facility], ['Value date', date]];
  const checks = [
    ['Facility matches the loan record', facility === record.facility],
    ['Currency matches', currency === record.currency],
    [type === 'drawdown' ? 'Amount is positive' : 'Amount is within the outstanding balance',
      type === 'drawdown' ? amount > 0 : amount <= record.outstanding],
  ];
  return { fields, checks, ok: checks.every((c) => c[1]) };
}

const steps = ['Read notice', 'Extract details', 'Check record', 'Route'];

export default function Demo() {
  const still = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [pick, setPick] = useState(0);
  const [step, setStep] = useState(still ? 4 : 0);
  const sample = samples[pick];
  const result = run(sample);

  useEffect(() => {
    if (step >= 4) return;
    const t = setTimeout(() => setStep(step + 1), 750);
    return () => clearTimeout(t);
  }, [step, pick]);

  const choose = (i) => { setPick(i); setStep(still ? 4 : 0); };

  return (
    <div className="demo">
      <div className="demo-head">
        <h2>Try a loan notice automation</h2>
        <p>Pick a sample notice and watch it get processed.</p>
      </div>
      <div className="picks" role="group" aria-label="Sample notices">
        {samples.map((s, i) => (
          <button key={s.name} aria-pressed={i === pick} onClick={() => choose(i)}>{s.name}</button>
        ))}
      </div>
      <ol className="pipe">
        {steps.map((s, i) => (
          <li key={s} className={step > i ? 'done' : step === i ? 'now' : ''}>{s}</li>
        ))}
      </ol>
      <div className="demo-body">
        <p className="notice">{sample.notice}</p>
        <dl className={step >= 2 ? 'show' : ''}>
          {result.fields.map(([k, v]) => (<div key={k}><dt>{k}</dt><dd>{v}</dd></div>))}
        </dl>
        <ul className={step >= 3 ? 'show' : ''}>
          {result.checks.map(([label, ok]) => (
            <li key={label} className={ok ? 'pass' : 'fail'}>{ok ? '✓' : '✕'} {label}</li>
          ))}
        </ul>
        <p aria-live="polite" className={`verdict ${step >= 4 ? 'show' : ''} ${result.ok ? 'pass' : 'fail'}`}>
          {step < 4 ? 'Processing' : result.ok ? 'Ready for booking review' : 'Sent to a person as an exception'}
        </p>
      </div>
      <p className="small">A simplified demo with made-up data, running in your browser. It is not a bank system.</p>
    </div>
  );
}
