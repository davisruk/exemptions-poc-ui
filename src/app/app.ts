import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { Store } from '@ngrx/store';
import { loadStores } from './state/app.actions';
import { selectLoading } from './state/app.selectors';
import { StoreListComponent } from './components/store-list.component';
import { ExemptionsComponent } from './components/exemptions.component';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    MatToolbarModule, MatSidenavModule, MatIconModule, MatListModule, MatProgressBarModule,
    StoreListComponent, ExemptionsComponent
  ],
  template: `
    <mat-toolbar class="brand-toolbar">
      <span>Exemptions PoC</span>
    </mat-toolbar>

    <mat-sidenav-container class="layout">
      <mat-sidenav mode="side" opened class="sidenav">
        <app-store-list></app-store-list>
      </mat-sidenav>

      <mat-sidenav-content class="content">
        <mat-progress-bar *ngIf="loading$ | async" mode="indeterminate"></mat-progress-bar>
        <app-exemptions></app-exemptions>
      </mat-sidenav-content>
    </mat-sidenav-container>
  `,
  styles: [`
    .layout { height: calc(100vh - 64px); } /* minus toolbar height */
    .sidenav { width: 280px; border-right: 1px solid rgba(0,0,0,0.06); }
    .content { padding: 16px; }
  `]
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
