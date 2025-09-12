import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Store } from '@ngrx/store';
import { selectSelectedStoreId, selectStores } from '../state/app.selectors';
import { selectStore } from '../state/app.actions';
import { StoreDto } from '../models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-store-list',
  standalone: true,
  imports: [CommonModule, MatListModule],
  template: `
    <mat-nav-list>
      <h3 mat-subheader>Stores</h3>
      <a mat-list-item
         *ngFor="let s of (stores$ | async) ?? []"
         [class.active]="(selectedId$ | async) === s.id"
         (click)="choose(s.id)">
         {{s.name}} <span class="muted">({{s.regionName}})</span>
      </a>
    </mat-nav-list>
  `,
  styles: [`
    .muted { margin-left: 8px; opacity: 0.7; font-size: 12px; }
    a.active { background: rgba(0,0,0,0.06); }
  `]
})
export class StoreListComponent {
    stores$:Observable<StoreDto[] | null>;
    selectedId$: Observable<number | null>;
    constructor(private store: Store) {
        this.stores$ = this.store.select(selectStores);
        this.selectedId$ = this.store.select(selectSelectedStoreId);
    }
  choose(id: number) { this.store.dispatch(selectStore({ storeId: id })); }
}
