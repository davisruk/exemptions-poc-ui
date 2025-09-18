import { Component, inject } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import {provideNativeDateAdapter} from '@angular/material/core';
import { Store } from '@ngrx/store';
import { querySPAEligibility } from '../../state/app.actions';
import { selectSelectedExemption, selectSelectedExemptionId, selectSelectedStoreId, selectSPAInfo } from '../../state/app.selectors';
import { EligibilityResultDto, SPAQuery } from '../../state/models';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';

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
    ReactiveFormsModule],
  providers: [provideNativeDateAdapter()],
  templateUrl: './spacard.html',
  styleUrl: './spacard.scss'
})
export class SPACard {
  
  dobCtrl = new FormControl<Date | null>(null);
  textCtrl = new FormControl<string>('', { nonNullable: true });
  private store = inject(Store);
  selectedStoreIdSignal = this.store.selectSignal(selectSelectedStoreId);
  selectedExemptionSignal = this.store.selectSignal(selectSelectedExemption);

  spaInfo$: Observable<EligibilityResultDto | null | undefined>;

  constructor() {
    this.spaInfo$ = this.store.select(selectSPAInfo);
  }

  onSubmit() {
    const exemption = this.selectedExemptionSignal();
    var storeId = this.selectedStoreIdSignal();
    var d:Date | null = this.dobCtrl.value; // Date | null
  
    if (exemption == null || d == null || storeId == null) return;

    const params : SPAQuery = {
      storeId: storeId, exemptionCode: exemption.code, dob: d
    }

    this.store.dispatch(querySPAEligibility({query: params}) )
  }

  isDisabled(): boolean {
  const exemption = this.selectedExemptionSignal();
    var storeId = this.selectedStoreIdSignal();
    var d:Date | null = this.dobCtrl.value; // Date | null
  
    return (exemption == null || d == null || storeId == null);
  }
}
