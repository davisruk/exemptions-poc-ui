import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { selectExemptions } from '../state/app.selectors';
import { Store } from '@ngrx/store';
import { ExemptionDto } from '../models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-exemptions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule],
  template: `
    <ng-container *ngIf="vm$ | async as vm">
      <mat-card *ngIf="vm; else noSelection">
        <mat-card-header>
          <mat-card-title>
            {{vm.storeName}} — <small>{{vm.regionName}}</small>
          </mat-card-title>
          <mat-card-subtitle>
            Store ID: {{vm.storeId}} | Region ID: {{vm.regionId}}
          </mat-card-subtitle>
        </mat-card-header>

        <mat-card-content>
          <table mat-table [dataSource]="vm.exemptions" class="mat-elevation-z1">
            <ng-container matColumnDef="code">
              <th mat-header-cell *matHeaderCellDef> Code </th>
              <td mat-cell *matCellDef="let e"> {{e.code}} </td>
            </ng-container>

            <ng-container matColumnDef="name">
              <th mat-header-cell *matHeaderCellDef> Name </th>
              <td mat-cell *matCellDef="let e"> {{e.name}} </td>
            </ng-container>

            <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
            <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>
          </table>
        </mat-card-content>
      </mat-card>

      <ng-template #noSelection>
        <p>Select a store from the left to view exemptions.</p>
      </ng-template>
    </ng-container>
  `,
  styles: [`
    table { width: 100%; margin-top: 12px; }
    mat-card-title small { font-weight: normal; opacity: 0.75; }
  `]
})
export class ExemptionsComponent {
  displayedColumns = ['code', 'name'];
  vm$: Observable<ExemptionDto | null>; 
  constructor(private store: Store) {
    this.vm$ = this.store.select(selectExemptions);
  }
}