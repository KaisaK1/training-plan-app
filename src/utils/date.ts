import { Months } from "@/constants";

export const formatWeekRange = (weekStart: string | undefined) => {
  if (!weekStart) return "";

  const [y, m, d] = weekStart.split("-").map(Number);
  if (!y || !m || !d) return weekStart;
  const start = new Date(y, m - 1, d);
  const end = new Date(y, m - 1, d + 6);
  const fmt = (dt: Date) => `${Months[dt.getMonth()]} ${dt.getDate()}`;
  return `${fmt(start)} – ${fmt(end)}`;
};

export const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export const getMonday = (date: Date) => {
  const monday = new Date(date);
  const diff = monday.getDay() === 0 ? -6 : 1 - monday.getDay();

  monday.setDate(monday.getDate() + diff);
  monday.setHours(0, 0, 0, 0);

  return monday;
};

export const pad = (n: number) => n.toString().padStart(2, "0");

export const dateKey = (d: Date) =>
  `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export const parseLocalDate = (value: string): Date => {
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);

  return new Date(year, month - 1, day);
};

export const toLocalDateString = (d: string | Date) => {
  const date = d instanceof Date ? d : parseLocalDate(d);

  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
};

export const startOfToday = () => {
  const d = new Date();
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};
export const startOfMonth = (d: Date) =>
  new Date(d.getFullYear(), d.getMonth(), 1);
export const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const getMonthGrid = (month: Date) => {
  const first = startOfMonth(month);
  const start = addDays(first, -((first.getDay() + 6) % 7));
  return Array.from({ length: 42 }, (_, i) => {
    const date = addDays(start, i);
    return {
      date,
      key: dateKey(date),
      inMonth: date.getMonth() === month.getMonth(),
    };
  });
};

export const formatDayLabel = (
  date: Date,
  opts: { weekday?: "short" | "long"; year?: boolean } = {},
) =>
  date.toLocaleDateString("en-US", {
    weekday: opts.weekday ?? "short",
    month: "short",
    day: "numeric",
    year: opts.year ? "numeric" : undefined,
  });

export const formatClock = (iso?: string | null) => {
  if (!iso) return "";
  const d = new Date(iso);
  return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
};
