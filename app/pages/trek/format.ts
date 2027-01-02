const number = new Intl.NumberFormat("en", { maximumFractionDigits: 0 });
const tenths = new Intl.NumberFormat("en", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export const whole = (n: number) => number.format(n);
export const km = (n: number) => `${tenths.format(n)} km`;
export const m = (n: number) => `${number.format(n)} m`;
export const duration = (h: number) => `${Math.floor(h)} h ${String(Math.round((h % 1) * 60)).padStart(2, "0")}`;
