import { Months } from '@/constants';

export const formatWeekRange = (weekStart: string | undefined) => {
    if (!weekStart) return '';

    const [y, m, d] = weekStart.split('-').map(Number);
    if (!y || !m || !d) return weekStart;
    const start = new Date(y, m - 1, d);
    const end = new Date(y, m - 1, d + 6);
    const fmt = (dt: Date) => `${Months[dt.getMonth()]} ${dt.getDate()}`;
    return `${fmt(start)} – ${fmt(end)}`;
};

export const formatDuration = (seconds: number | undefined) => {
    const total = Math.round(seconds ?? 0);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    if (h > 0) return `${h}h ${m}m`;
    if (m > 0) return `${m}m ${s.toString().padStart(2, '0')}s`;
    return `${s}s`;
};

export const formatDate = (date: Date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');

    return `${year}-${month}-${day}`;
};

export const getMonday = (date: Date) => {
    const monday = new Date(date);
    const diff = monday.getDay() === 0 ? -6 : 1 - monday.getDay();

    monday.setDate(monday.getDate() + diff);
    monday.setHours(0, 0, 0, 0);

    return monday;
};

export const pad = (n: number) => n.toString().padStart(2, '0');

export const dateKey = (d: Date) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
