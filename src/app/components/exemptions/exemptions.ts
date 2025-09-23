import { AfterViewInit, Component, inject, ViewChild, WritableSignal, signal, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { ExemptionDto, ExemptionEntryDto, ExemptionTableDataControl } from '../../state/models';
import { selectCurrentExemptionList, selectExemptions, selectExemptionTableData, selectSelectedExemptionId } from '../../state/app.selectors';
import { selectExemption } from '../../state/app.actions';

@Component({
  selector: 'app-exemptions',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatTableModule, MatPaginatorModule],
  templateUrl: "./exemptions.html",
  styleUrl: "./exemptions.scss"
})
export class ExemptionsComponent {

  private store:Store = inject(Store);
  selectedExemptionSignal = this.store.selectSignal(selectSelectedExemptionId);
  displayedColumns = ['code', 'name'];
  vm$: Observable<ExemptionDto | null>; 
  etd$: Observable<ExemptionTableDataControl | null>;
  etlSignal = this.store.selectSignal(selectCurrentExemptionList);
  dataSource: MatTableDataSource<ExemptionEntryDto> = new MatTableDataSource<ExemptionEntryDto>([]);

  // Need to use a setter on @ViewChild as the data is fetched via effect and service
  // NgAfterViewInit will be too early as the template uses @if to ensure the data is loaded.
  // The setter is called each time angular needs to set the property (each refresh) whereas
  // AfterViewInit is onlyc called once.  
  @ViewChild(MatPaginator) set matPaginator(p: MatPaginator | undefined) {
    if (p) {
      // assign pagination control to the datasource
      this.dataSource.paginator = p;
    }
  }

  constructor() {
    this.vm$ = this.store.select(selectExemptions);
    this.etd$= this.store.select(selectExemptionTableData);
    // repost the dataset to the datasource each time the store changes
    effect(()=> this.dataSource.data = this.etlSignal());
  }

  onSelect(r:ExemptionEntryDto){
    this.store.dispatch(selectExemption({exemptionId: r.id}));
  }

  isSelected(r:ExemptionEntryDto):boolean {
    return !(r == undefined || r.id != this.selectedExemptionSignal());
  }
}