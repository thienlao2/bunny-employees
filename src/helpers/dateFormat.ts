export function formatToShortDay(dateStr: string): string {
    const date = new Date(dateStr)
    return new Intl.DateTimeFormat('uk-UA', {
        weekday: 'short',
        day: '2-digit',
    }).format(date)
}
