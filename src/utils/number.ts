export const sanitizeNumberText = (text: string, decimal = false) => {
  if (!decimal) return text.replace(/\D/g, "");
  const cleaned = text.replace(/,/g, ".").replace(/[^0-9.]/g, "");
  const [int, ...rest] = cleaned.split(".");
  return rest.length ? `${int}.${rest.join("")}` : int;
};

export const parseNumber = (text: string): number | undefined => {
  if (text === "" || text === ".") return undefined;
  const n = Number(text);
  return Number.isFinite(n) ? n : undefined;
};
