export function addDays(date: Date, days: number) {
    const result = new Date(date);
    result.setUTCDate(result.getUTCDate() + days);
    return result;
}

export function isExpired(date: Date) {
    return date.getTime() < new Date().getTime();
}
