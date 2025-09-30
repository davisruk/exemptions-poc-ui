import { CommonModule } from "@angular/common";
import { Component, forwardRef, Input, OnDestroy, OnInit, ViewChild } from "@angular/core";
import { AbstractControl, ControlValueAccessor, FormControl, NG_VALIDATORS, NG_VALUE_ACCESSOR, ReactiveFormsModule, ValidationErrors, Validator } from "@angular/forms";
import { MatButtonModule } from "@angular/material/button";
import { MatDatepicker, MatDatepickerInput, MatDatepickerModule } from "@angular/material/datepicker";
import { MatIconModule } from "@angular/material/icon";
import { MatFormField, MatInputModule } from "@angular/material/input";
import { MatTooltipModule } from "@angular/material/tooltip";
import { Subscription } from "rxjs";
import { parseGbDate } from "../../utils/gb-date-parse";

@Component({
    selector: 'app-gb-date-picker',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatFormField,
        MatDatepickerModule,
        MatInputModule,
        MatIconModule,
        MatButtonModule,
        MatTooltipModule
    ],
    templateUrl: 'gb-date-picker.html',
    styleUrls: ['gb-date-picker.scss'],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => GBDateInputComponent),
            multi: true,
        },
        {
            provide: NG_VALIDATORS,
            useExisting: forwardRef(() => GBDateInputComponent),
            multi: true,
        },
    ],
})
export class GBDateInputComponent implements OnInit, OnDestroy, ControlValueAccessor, Validator {
    @Input() label = 'Date';
    @Input() placeholder = 'DD/MM/YYYY';
    @Input() min?: Date;
    @Input() max?: Date;
    @Input() showButton = false;
    @Input() buttonIcon: string = 'clear';
    @Input() buttonTooltip?: string;
    @Input() buttonAriaLabel?: string;
    @Input() buttonValueFactory?: (current: Date | null) => Date | null;

    readonly inner = new FormControl<Date | null>(null, {updateOn: 'change'});
    errorMsg = '';

    @ViewChild(MatDatepickerInput) private datePickerInput?: MatDatepickerInput<Date>;
    @ViewChild(MatDatepicker) private datePicker?: MatDatepicker<Date>;

    private sub = new Subscription();

    private onChange: (v: Date | null) => void = () => {};
    private onTouched: () => void = () => {};

    writeValue(value: Date | null): void {
        this.inner.setValue(value, {emitEvent: false});
        this.updateErrorMessageFromCurrentText();
    }

    registerOnChange(fn: (v: Date | null) => void): void { this.onChange = fn; }
    registerOnTouched(fn: () => void): void { this.onTouched}
    
    setDisabledState(isDisabled: boolean): void {
        isDisabled ? this.inner.disable({emitEvent: false}) : this.inner.enable({emitEvent:false});
    }

    validate(_: AbstractControl): ValidationErrors | null {
        return this.inner.errors ?? null;
    }

    registerOnValidatorChange(fn: () => void): void {
        this.sub.add(this.inner.statusChanges.subscribe(() => fn()));
    }

    ngOnInit(): void {
        this.sub.add(this.inner.valueChanges.subscribe(v=> this.onChange(v)));
    }
    
    ngOnDestroy(): void {
        this.sub.unsubscribe();
    }

    onRawInput(ev: Event): void {
        const raw = (ev.target as HTMLInputElement).value ?? '';
        const r = parseGbDate(raw);
        this.errorMsg = r.state === 'invalid' ? r.message : '';
        this.onTouched();
    }

    onButtonClick(): void {
        if (!this.buttonValueFactory) return;
        const current = this.inner.value ?? null;
        const next = this.buttonValueFactory(current);
        this.inner.setValue(next);
        this.errorMsg = '';
        this.onTouched();
    }

    private updateErrorMessageFromCurrentText(): void {
        const el = this.datePickerInput?.getConnectedOverlayOrigin()?.nativeElement as HTMLInputElement | undefined;
        if (!el) {this.errorMsg = ''; return;}
        const r = parseGbDate(el.value ?? '');
        this.errorMsg = r.state === 'invalid' ? r.message : '';
    }
}