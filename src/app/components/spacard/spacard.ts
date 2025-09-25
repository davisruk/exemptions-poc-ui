import { Component, inject } from '@angular/core';
import { MAT_DATE_LOCALE, provideNativeDateAdapter} from '@angular/material/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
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
    ReactiveFormsModule],
  providers: [provideNativeDateAdapter(),{ provide: MAT_DATE_LOCALE, useValue: 'en-GB' }],
  templateUrl: './spacard.html',
  styleUrl: './spacard.scss'
})
export class SPACard {
  
  dobCtrl = new FormControl<Date | null>(null);
  textCtrl = new FormControl<string>('', { nonNullable: true });
  asOfCtrl = new FormControl<Date | null>(new Date());
  sexCtrl = new FormControl('M');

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

  isDisabled(): boolean {
      return this.readInputs() === null;
  }

  // take a snapshot of values required to test if button is disabled
  // button still receives events as disabledInteractive is set
  // so need to test in onSubmit and isDisabled
  private readInputs(): | {exemption: ExemptionEntryDto; storeId: number; dob: Date; asOf: Date; sex: string} | null {
    const exemption = this.selectedExemptionSignal();
    var storeId = this.selectedStoreIdSignal();
    var dob = this.dobCtrl.value; // Date | null
    var asOf = this.asOfCtrl.value; // Date | null
    var sex = this.sexCtrl.value;
    if ((exemption == null || dob == null || storeId == null)) return null;
    if (asOf == null) asOf = new Date(); // default to today
    if (sex == null) sex = "ANY";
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

  setToday() {
    const today = new Date();
    this.asOfCtrl.setValue(today);
  }
}
