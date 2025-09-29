export type GBParseResult =
    | {state: 'incomplete' }
    | {state: 'invalid'; code: 'badFormat' | 'badMonth' | 'badDay' | 'nonLeapFeb'; message: string}
    | {state: 'valid'; date:Date}


    const daysInMonth: number[] = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 31, 31];
    const isLeapYear = (y: number): boolean => (y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0);

    export function parseGbDate(value: string): GBParseResult {
        const s = value.trim();
        if (!s) return  {state: 'incomplete'};
        
        const m = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{4})$/.exec(s);
        if (!m) return {state: 'incomplete'};
        const dd = Number(m[1]);
        const mm = Number(m[2]);
        const yyyy = Number(m[3]);
        var allowedDays = mm === 2 ? (isLeapYear(yyyy) ? 29: 28) : daysInMonth[mm - 1];
        if (mm < 1 || mm > 12) return {state: 'invalid', code: 'badMonth', message: 'Month must be between 01 and 12'};
        if (dd < 1 || dd > allowedDays) {
            if (mm === 2 && dd === 29 && !isLeapYear(yyyy)) {
                return {state: 'invalid', code: 'nonLeapFeb', message: `${yyyy} is not a leap year`}
            }
            return {state: 'invalid', code: 'badDay', message: `Day must be between 01 and ${String(allowedDays).padStart(2,'0')} for this month`}
        }
        return {state: 'valid', date: new Date(yyyy, mm - 1, dd)};
    }


