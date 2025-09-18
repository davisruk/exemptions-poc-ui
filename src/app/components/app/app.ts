import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Store } from '@ngrx/store';
import { loadStores } from '../../state/app.actions';
import { selectLoading } from '../../state/app.selectors';
import { StoreListComponent } from '../storelist/store-list';
import { Observable } from 'rxjs';
import { ExemptionsComponent } from '../exemptions/exemptions';
import { SPACard } from "../spacard/spacard";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule, MatSidenavModule, MatIconModule, MatListModule, MatProgressBarModule,
    StoreListComponent, ExemptionsComponent,
    SPACard
],
  templateUrl: "./app.html",
  styleUrl: "./app.scss"
})
export class App implements OnInit {
  
  loading$:Observable<boolean>;
  
  constructor(private store: Store) {
    this.loading$ = this.store.select(selectLoading);
  }

  ngOnInit(): void {
    this.store.dispatch(loadStores());
  }
}
