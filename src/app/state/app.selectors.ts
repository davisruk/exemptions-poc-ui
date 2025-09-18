import { createFeatureSelector, createSelector } from '@ngrx/store';
import { AppState } from './app.reducer';

export const selectApp = createFeatureSelector<AppState>('app');

export const selectStores = createSelector(selectApp, s => s.stores);
export const selectSelectedStoreId = createSelector(selectApp, s => s.selectedStoreId);
export const selectLoading = createSelector(selectApp, s => s.loading);
export const selectError = createSelector(selectApp, s => s.error);
export const selectExemptions = createSelector(selectApp, s => s.exemptions);

export const selectSPAInfo = createSelector(selectApp, s => s.spaInfo);
export const selectSPAQuery = createSelector(selectApp, s => s.spaQuery);
