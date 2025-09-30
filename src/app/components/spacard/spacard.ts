import { Component, inject } from '@angular/core';
import { DateAdapter, ErrorStateMatcher, MAT_DATE_FORMATS, MAT_DATE_LOCALE, provideNativeDateAdapter} from '@angular/material/core';
import { FormControl, FormGroupDirective, FormsModule, NgForm, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip'
import { MatButtonToggleModule } from '@angular/material/button-toggle'
import { Store } from '@ngrx/store';
import { querySPAEligibility } from '../../state/app.actions';
import { selectSelectedExemption, selectSelectedStoreId, selectSPAInfo } from '../../state/app.selectors';
import { ExemptionEntryDto, SPAQuery } from '../../state/models';
import { GB_DATE_FORMATS, GBNativeDateAdapter } from '../../utils/GbNativeDateAdapter';
import { parseGbDate } from '../../utils/gb-date-parse';
import { GBDateInputComponent } from "../gbdatepicker/gb-date-picker";


@Component({
  selector: 'app-spacard',
  imports: [
    CommonModule,
    MatCardModule,
    MatDatepickerModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatButtonToggleModule,
    ReactiveFormsModule,
    GBDateInputComponent
],
  providers: [
    { provide: DateAdapter, useClass: GBNativeDateAdapter, deps: [MAT_DATE_LOCALE] },
    { provide: MAT_DATE_LOCALE, useValue: 'en-GB' },
    { provide: MAT_DATE_FORMATS, useValue: GB_DATE_FORMATS },
  ],
  templateUrl: './spacard.html',
  styleUrl: './spacard.scss'
})
export class SPACard {
  
  dobCtrl = new FormControl<Date | null>(null, {
    updateOn: 'change',
  });
  dobMsg = '';
  
  textCtrl = new FormControl<string>('', { nonNullable: true });
  asOfCtrl = new FormControl<Date | null>(new Date(), {
    updateOn: 'change',
  });
  asOfMsg = '';
  sexCtrl = new FormControl('M');
  alwaysShowInvalid = new AlwaysShowInvalid();
  
  private store = inject(Store);
  selectedStoreIdSignal = this.store.selectSignal(selectSelectedStoreId);
  selectedExemptionSignal = this.store.selectSignal(selectSelectedExemption);
  spaInfoSignal = this.store.selectSignal(selectSPAInfo);

  onSubmit() {
    const snapshot = this.readInputs();
  
    if (!snapshot) return;

    const {exemption, storeId, dob, asOf, sex} = snapshot;
    const params : SPAQuery = {
      storeId: storeId, exemptionCode: exemption.code, dob: dob, asOf: asOf, sex: sex 
    }

    this.store.dispatch(querySPAEligibility({query: params}) )
  }

  onDobTyping(ev: Event){
    const raw = (ev.target as HTMLInputElement).value;
    const res = parseGbDate(raw);
    this.dobMsg = res.state === 'invalid' ? res.message : '';
  }

  onAsOfTyping(ev: Event){
    const raw = (ev.target as HTMLInputElement).value;
    const res = parseGbDate(raw);
    this.asOfMsg = res.state === 'invalid' ? res.message : '';
  }

  isDisabled(): boolean {
      return this.readInputs() === null;
  }

  // take a snapshot of values required to test if button is disabled
  // button still receives events as disabledInteractive is set
  // so need to test in onSubmit and isDisabled
  private readInputs(): | {exemption: ExemptionEntryDto; storeId: number; dob: Date; asOf?: Date | null; sex?: string | null} | null {
    const exemption = this.selectedExemptionSignal();
    var storeId = this.selectedStoreIdSignal();
    var dob = this.dobCtrl.value; // Date | null
    var asOf = this.asOfCtrl.value; // Date | null
    var sex = this.sexCtrl.value;
    if ((exemption == null || dob == null || storeId == null)) return null;
    return { exemption, storeId, dob, asOf, sex };
  }
  
  private startOfDay(d:Date): number {
    return new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  }

  isToday(): boolean {
    const v = this.asOfCtrl.value as Date | null;
    if (!v) return false;
    const today = new Date();
    return this.startOfDay(v) === this.startOfDay(today);
  }

  setToday(_: Date|null): Date | null {
    return new Date();
  }

  clearDob(_: Date|null): Date | null {
    return null;
  }
  
}

export class AlwaysShowInvalid implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null) {
    return !!(control && control.invalid);
  }
}


