export const pluralize = (n: number, word: string) =>
  `${n} ${word}${n === 1 ? "" : "s"}`;
