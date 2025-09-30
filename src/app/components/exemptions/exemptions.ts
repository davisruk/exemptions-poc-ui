import { Component, inject, ViewChild, effect, DestroyRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { Store } from '@ngrx/store';
import { ExemptionEntryDto } from '../../state/models';
import { selectCurrentExemptionList, selectExemptions, selectExemptionTableData, selectSearchCriteria, selectSelectedExemptionId } from '../../state/app.selectors';
import { clearExemptionsQuery, pageChange, queryExemptions, selectExemption } from '../../state/app.actions';
import { MatInputModule } from "@angular/material/input";
import { MatIconModule } from "@angular/material/icon";
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, filter, map, startWith } from 'rxjs';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-exemptions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatPaginatorModule, MatInputModule, MatIconModule, ReactiveFormsModule, MatButtonModule, MatFormFieldModule],
  templateUrl: "./exemptions.html",
  styleUrl: "./exemptions.scss"
})
export class ExemptionsComponent {
  private store:Store = inject(Store);
  private destroyRef = inject(DestroyRef);
  selectedExemptionSignal = this.store.selectSignal(selectSelectedExemptionId);
  displayedColumns = ['code', 'name'];
  edSignal = this.store.selectSignal(selectExemptions); 
  etdcSignal = this.store.selectSignal(selectExemptionTableData);
  etlSignal = this.store.selectSignal(selectCurrentExemptionList);
  scSignal = this.store.selectSignal(selectSearchCriteria);
  dataSource: MatTableDataSource<ExemptionEntryDto> = new MatTableDataSource<ExemptionEntryDto>([]);
  queryInput = new FormControl();

  // Need to use a setter on @ViewChild as the data is fetched via effect and service
  // NgAfterViewInit will be too early as the paginator is behind an @if guard that ensures
  // the data is loaded and will not exist at that point.
  // The setter is called each time angular needs to set the property (each refresh) whereas
  // AfterViewInit is only called once.  
  @ViewChild(MatPaginator) set matPaginator(p: MatPaginator | undefined) {
    if (p) {
      // assign pagination control to the datasource
      this.dataSource.paginator = p;
    }
  }

  constructor() {
    // repost the dataset to the datasource each time the store changes
    effect(()=> this.dataSource.data = this.etlSignal());

    // update input control if the store changes - FormControl does not
    // allow 2 way binding - some actions will change the query string
    // held in the store e.g selecting a new store. these need to be
    // reflected in the control
    effect(() => {
      const text = this.scSignal() ?? '';
      if (this.queryInput.value !== text) {
        // don't emit event - otherwise the valueChanges event
        // may fire and cause a circular relationship
        this.queryInput.setValue(text, { emitEvent: false });
      }
    });

    this.queryInput.valueChanges.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      filter (v => typeof v === 'string' && (v.length === 0 || v.length >=3)),
      map(v => v ?? ''),
      takeUntilDestroyed(this.destroyRef)
    ).subscribe (v => {
      this.store.dispatch(queryExemptions({query: v}));
    })
  }

  onSelect(r:ExemptionEntryDto){
    this.store.dispatch(selectExemption({exemptionId: r.id}));
  }

  isSelected(r:ExemptionEntryDto):boolean {
    return !(r == undefined || r.id != this.selectedExemptionSignal());
  }

  onClearQuery() {
    this.store.dispatch(clearExemptionsQuery());
  }

  pageChange(evt: PageEvent): void{
    if (evt.pageSize != this.etdcSignal().pageSize)
      this.store.dispatch(pageChange({pageSize: evt.pageSize}));
  }
}