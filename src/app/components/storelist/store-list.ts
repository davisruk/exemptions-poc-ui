import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { Store } from '@ngrx/store';
import { selectSelectedStoreId, selectStores } from '../../state/app.selectors';
import { selectStore } from '../../state/app.actions';

@Component({
  selector: 'app-store-list',
  standalone: true,
  imports: [CommonModule, MatListModule],
  templateUrl: "./store-list.html",
  styleUrl: "./store-list.scss"
})
export class StoreListComponent {
  store = inject(Store);
  storesSignal = this.store.selectSignal(selectStores);
  selectedIdSignal = this.store.selectSignal(selectSelectedStoreId);

  choose(id: number) { this.store.dispatch(selectStore({ storeId: id })); }
}
