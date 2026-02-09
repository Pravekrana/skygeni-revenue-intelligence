export function getQuarter(date: Date) {
  return Math.floor(date.getMonth() / 3) + 1;
}

export function quarterKey(date: Date) {
  return `${date.getFullYear()}-Q${getQuarter(date)}`;
}
