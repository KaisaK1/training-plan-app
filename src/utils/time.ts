export const formatTotalTime = (seconds: number) => {
    const totalMinutes = Math.floor(seconds / 60);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;

    return `${h}h ${m.toString().padStart(2, '0')}m`;
};
