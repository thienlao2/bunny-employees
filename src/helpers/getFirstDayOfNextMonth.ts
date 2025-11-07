export const getFirstDayOfNextMonth = (dateStr: string): string => {
    const [year, month] = dateStr.split('-').map(Number)
    const nextMonth = month === 12 ? 1 : month + 1
    const nextYear = month === 12 ? year + 1 : year
    return `${nextYear}-${String(nextMonth).padStart(2, '0')}-01`
}

export const getLastDayOfMonth = (date: Date): string => {
    const year = date.getFullYear()
    const month = date.getMonth()
    const lastDayDate = new Date(year, month + 1, 0)
    const yyyy = lastDayDate.getFullYear()
    const mm = String(lastDayDate.getMonth() + 1).padStart(2, '0')
    const dd = String(lastDayDate.getDate()).padStart(2, '0')
    return `${yyyy}-${mm}-${dd}`
}
