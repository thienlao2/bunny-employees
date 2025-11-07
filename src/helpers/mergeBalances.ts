export const mergeDailyBalances = (cash: Record<string, number>, terminal: Record<string, number>) => {
    const result: Record<string, number> = {}
    const allDates = new Set([...Object.keys(cash), ...Object.keys(terminal)])
    allDates.forEach(date => {
        result[date] = (cash[date] || 0) + (terminal[date] || 0)
    })
    return result
}
