export const formatMoney = (value: number) => `$${Number(value).toFixed(2)}`;

export const formatDate = (value: string) => new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
});

export const calculateDaysLeft = (endDate: string) => {
    const now = new Date();
    const target = new Date(endDate);
    const diff = Math.ceil((target.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    return diff > 0 ? diff : 0;
};
