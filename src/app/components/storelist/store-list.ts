import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Store } from '@ngrx/store';
import { selectSelectedStoreId, selectStores } from '../../state/app.selectors';
import { selectStore } from '../../state/app.actions';
import { StoreDto } from '../../state/models';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-store-list',
  standalone: true,
  imports: [CommonModule, MatListModule],
  templateUrl: "./store-list.html",
  styleUrl: "./store-list.scss"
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
