export function valid(...n: number[]) {
  if (n.some((v) => !Number.isFinite(v) || v < 0))
    throw new Error("Enter valid, nonnegative numbers.");
}
export function increase(previous: number, current: number, months: number) {
  valid(previous, current, months);
  if (previous === 0 || months === 0)
    throw new Error(
      "Previous premium and policy months must be greater than zero.",
    );
  return {
    difference: current - previous,
    percent: ((current - previous) / previous) * 100,
    monthly: (current - previous) / months,
    annual: ((current - previous) / months) * 12,
  };
}
export function installments(
  payment: number,
  count: number,
  fee: number,
  annual: number,
) {
  valid(payment, count, fee, annual);
  if (!Number.isInteger(count) || count < 1 || count > 12)
    throw new Error("Use 1–12 payments for the same annual period.");
  return {
    total: (payment + fee) * count,
    annual,
    difference: (payment + fee) * count - annual,
  };
}
export function deductible(claim: number, amount: number) {
  valid(claim, amount);
  return {
    contribution: Math.min(claim, amount),
    remaining: Math.max(0, claim - amount),
  };
}
export function bundle(auto: number, home: number, combined: number) {
  valid(auto, home, combined);
  const separate = auto + home;
  return {
    separate,
    combined,
    difference: separate - combined,
    percent: separate ? ((separate - combined) / separate) * 100 : 0,
  };
}
export function normalize(premium: number, months: number, fees: number) {
  valid(premium, months, fees);
  if (months <= 0)
    throw new Error("Policy duration must be greater than zero.");
  return {
    monthly: (premium + fees) / months,
    annual: ((premium + fees) / months) * 12,
  };
}
