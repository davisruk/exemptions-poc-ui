import { createReducer, on } from '@ngrx/store';
import * as AppActions from './app.actions';
import { StoreDto, ExemptionDto, SPAQuery, EligibilityResultDto, ExemptionTableDataControl, ExemptionEntryDto } from './models';

export interface AppState {
  stores: StoreDto[];
  selectedStoreId: number | null;
  exemptions: ExemptionDto | null;
  selectedExemptionId: number | null,
  loading: boolean;
  error?: string | null;
  spaQuery?: SPAQuery | null;
  spaInfo?: EligibilityResultDto | null;
  exemptionTableData: ExemptionTableDataControl;
}

const emptyExemptionTableData: ExemptionTableDataControl = {
  searchCriteria: "",
  pageSizeOptions: [3,5,10,15,20],
  pageSize: 5,
  currentExemptionList: []
}

const initialState: AppState = {
  stores: [],
  selectedStoreId: null,
  exemptions: null,
  selectedExemptionId: null,
  loading: false,
  error: null,
  spaQuery: null,
  spaInfo: null,
  exemptionTableData: emptyExemptionTableData
};

export const appReducer = createReducer(
  initialState,
  on(AppActions.loadStores, (s) => ({ ...s, loading: true, error: null })),
  on(AppActions.loadStoresSuccess, (s, { stores }) => ({
    ...s,
    stores,
    loading: false,
    selectedStoreId: s.selectedStoreId ?? (stores.length ? stores[0].id : null)
  })),
  on(AppActions.loadStoresFailure, (s, { error }) => ({ ...s, loading: false, error })),

  on(AppActions.selectStore, (s, { storeId }) => ({
    ...s, selectedStoreId: storeId, selectedExemptionId: null, exemptions: null, spaInfo: null, loading: true, error: null,
    exemptionTableData: {
      ...s.exemptionTableData,
      searchCriteria: emptyExemptionTableData.searchCriteria,
      currentExemptionList: emptyExemptionTableData.currentExemptionList
    }
  })),

  on(AppActions.loadExemptions, (s) => ({ ...s, loading: true, error: null })),
  on(AppActions.loadExemptionsSuccess, (s, { data }) => ({ ...s,
     exemptions: data,
     exemptionTableData: { ...s.exemptionTableData, currentExemptionList: data.exemptions },
     loading: false
  })),
  on(AppActions.loadExemptionsFailure, (s, { error }) => ({ ...s, loading: false, error })),
  on(AppActions.selectExemption, (s, { exemptionId }) => ({
    ...s, selectedExemptionId: exemptionId, loading: false, error: null
  })),
  on(AppActions.queryExemptions, (s, { query }) => ({
    ...s,
    exemptionTableData: {
      ...s.exemptionTableData,
      searchCriteria: query,
      currentExemptionList: queryTableData(query, s.exemptions?.exemptions ?? []),
    }
  })),
  on(AppActions.clearExemptionsQuery, (s) => ({
    ...s,
    exemptionTableData: {
      ...s.exemptionTableData,
      searchCriteria: '',
      currentExemptionList: s.exemptions?.exemptions ?? [],
    }
  })),
  on(AppActions.pageChange, (s, { pageSize }) => ({
    ...s,
    exemptionTableData: {
      ...s.exemptionTableData,
      pageSize: pageSize
    }      
  })),
  on(AppActions.querySPAEligibility, (s, { query }) => ({ ...s, spaQuery: query, loading: true, error: null })),
  on(AppActions.querySPAEligibilitySuccess, (s, { data }) => ({ ...s, spaInfo: data, loading: false })),
  on(AppActions.querySPAEligibilityFailure, (s, { error }) => ({ ...s, loading: false, error })),
);

function queryTableData (query: string, dataset: ExemptionEntryDto[]): ExemptionEntryDto[] {
  return query === '' ? dataset : dataset.filter((v) => v.code.toLowerCase().includes(query) || v.name.toLowerCase().includes(query));
}