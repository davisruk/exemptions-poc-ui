import { Component, inject, ViewChild, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { Store } from '@ngrx/store';
import { ExemptionEntryDto } from '../../state/models';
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
  edSignal = this.store.selectSignal(selectExemptions); 
  etdcSignal = this.store.selectSignal(selectExemptionTableData);
  etlSignal = this.store.selectSignal(selectCurrentExemptionList);
  dataSource: MatTableDataSource<ExemptionEntryDto> = new MatTableDataSource<ExemptionEntryDto>([]);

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
  }

  onSelect(r:ExemptionEntryDto){
    this.store.dispatch(selectExemption({exemptionId: r.id}));
  }

  isSelected(r:ExemptionEntryDto):boolean {
    return !(r == undefined || r.id != this.selectedExemptionSignal());
  }
}