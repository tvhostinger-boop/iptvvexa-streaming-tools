export function estimate({mbps, screens, hours, days, margin=25}) {
  const values=[mbps,screens,hours,days,margin];
  if (!values.every(Number.isFinite) || mbps<=0 || !Number.isInteger(screens) || screens<1 || hours<0 || hours>24 || !Number.isInteger(days) || days<1 || days>31 || margin<0) throw new RangeError('Invalid input');
  return {bandwidth:mbps*screens*(1+margin/100), dailyGB:mbps*screens*hours*0.45, monthlyGB:mbps*screens*hours*days*0.45};
}
