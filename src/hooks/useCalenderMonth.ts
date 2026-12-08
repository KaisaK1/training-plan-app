import { useMemo, useState } from "react";
import { dateKey, getMonthGrid, startOfMonth } from "@/utils";

export function useCalendarMonth() {
  const [month, setMonth] = useState(() => startOfMonth(new Date()));
  const [selectedKey, setSelectedKey] = useState(() => dateKey(new Date()));
  const grid = useMemo(() => getMonthGrid(month), [month]);

  const changeMonth = (delta: number) => {
    const next = new Date(month.getFullYear(), month.getMonth() + delta, 1);
    const today = new Date();

    const isCurrentMonth =
      next.getFullYear() === today.getFullYear() &&
      next.getMonth() === today.getMonth();

    setMonth(next);
    setSelectedKey(dateKey(isCurrentMonth ? today : next));
  };

  const selectDate = (date: Date) => {
    setSelectedKey(dateKey(date));
    setMonth((m) =>
      date.getMonth() === m.getMonth() && date.getFullYear() === m.getFullYear()
        ? m
        : startOfMonth(date),
    );
  };

  const from = grid[0].date;
  const last = grid[grid.length - 1].date;
  const to = new Date(
    last.getFullYear(),
    last.getMonth(),
    last.getDate(),
    23,
    59,
    59,
  );

  return { month, grid, selectedKey, changeMonth, selectDate, from, to };
}
