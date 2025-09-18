import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ExemptionDto, ExemptionEntryDto } from '../../state/models';
import { selectExemptions, selectSelectedExemptionId } from '../../state/app.selectors';
import { selectExemption } from '../../state/app.actions';

@Component({
  selector: 'app-exemptions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule],
  templateUrl: "./exemptions.html",
  styleUrl: "./exemptions.scss"
})
export class ExemptionsComponent {
  private store:Store = inject(Store);
  selectedExemptionSignal = this.store.selectSignal(selectSelectedExemptionId);
  displayedColumns = ['code', 'name'];
  vm$: Observable<ExemptionDto | null>; 

  constructor() {
    this.vm$ = this.store.select(selectExemptions);
  }

  onSelect(r:ExemptionEntryDto){
    console.log(`Exemption Selected: ${r.code}`);
    this.store.dispatch(selectExemption({exemptionId: r.id}));
  }

  isSelected(r:ExemptionEntryDto):boolean {
    return !(r == undefined || r.id != this.selectedExemptionSignal());
  }
}