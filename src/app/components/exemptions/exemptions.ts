import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ExemptionDto } from '../../state/models';
import { selectExemptions } from '../../state/app.selectors';

@Component({
  selector: 'app-exemptions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule],
  templateUrl: "./exemptions.html",
  styleUrl: "./exemptions.scss"
})
export class ExemptionsComponent {
  displayedColumns = ['code', 'name'];
  vm$: Observable<ExemptionDto | null>; 
  constructor(private store: Store) {
    this.vm$ = this.store.select(selectExemptions);
  }
}