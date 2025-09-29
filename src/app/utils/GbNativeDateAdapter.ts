import { Inject, Injectable, Optional } from "@angular/core";
import { MAT_DATE_LOCALE, MatDateFormats, NativeDateAdapter } from "@angular/material/core";
import { parseGbDate } from "./gb-date-parse";

@Injectable()
export class GBNativeDateAdapter extends NativeDateAdapter {
    daysInMonth: number[] = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 31, 31];

    constructor (@Optional() @Inject(MAT_DATE_LOCALE) matDateLocale: string) {
        super(matDateLocale);    
    }

    override parse(value: unknown): Date | null {
        if (typeof value !== 'string') return super.parse(value as any);
        const res = parseGbDate(value);
        if (res.state === 'valid') return res.date;
        if (res.state === 'incomplete') return null;
        return this.invalid();
    }

}

export const GB_DATE_FORMATS: MatDateFormats = {
    parse: { dateInput: 'dd/MM/yyyy'},
    display: {
        dateInput: 'dd/MM/yyyy',
        monthYearLabel: 'MMM yyyy',
        dateA11yLabel: 'dd MMMM yyyy',
        monthYearA11yLabel: 'MMMM yyyy'
    }
}