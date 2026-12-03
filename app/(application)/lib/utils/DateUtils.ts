export class DateUtils {
    static getTodayOrWeekDay(date: Date, lowerCaseEnabled: boolean): string {
        const todayDate: Date = new Date();
        const isToday: boolean = todayDate.getFullYear() === date.getFullYear() &&
            todayDate.getMonth() === date.getMonth() &&
            todayDate.getDate() === date.getDate();
        const weekDays: string[] = ["Вс", "Пн", "Вт", "Ср", "Чт", "Пт", "Сб"];

        const result = isToday ? "Сегодня" : weekDays[date.getDay()];
        if (lowerCaseEnabled) {
            return result.toLowerCase();
        }

        return result;
    }
}