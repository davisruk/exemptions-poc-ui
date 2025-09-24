import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './app.reducer';

export const selectApp = createFeatureSelector<AppState>('app');

export const selectLoading = createSelector(selectApp, s => s.loading);
export const selectError = createSelector(selectApp, s => s.error);

export const selectStores = createSelector(selectApp, s => s.stores);
export const selectSelectedStoreId = createSelector(selectApp, s => s.selectedStoreId);

export const selectExemptions = createSelector(selectApp, s => s.exemptions);
export const selectSelectedExemptionId = createSelector(selectApp, s=>s.selectedExemptionId);
export const selectSelectedExemption = createSelector(selectApp, s=> {
    if (s.exemptions != null) {
        return s.exemptions.exemptions.find(i => i.id === s.selectedExemptionId);
    }
    return null;
})

export const selectSPAInfo = createSelector(selectApp, s => s.spaInfo);
export const selectSPAQuery = createSelector(selectApp, s => s.spaQuery);

export const selectCurrentExemptionList = createSelector(selectApp, s=> s.exemptionTableData.currentExemptionList);
export const selectExemptionTableData = createSelector(selectApp, s=> s.exemptionTableData);
export const selectSearchCriteria = createSelector(selectExemptionTableData, s=>s.searchCriteria);