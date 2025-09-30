import { createAction, props } from '@ngrx/store';
import { StoreDto, ExemptionDto, SPAQuery, EligibilityResultDto } from './models';

export const loadStores = createAction('[Stores] Load Stores');
export const loadStoresSuccess = createAction('[Stores] Load Stores Success', props<{ stores: StoreDto[] }>());
export const loadStoresFailure = createAction('[Stores] Load Stores Failure', props<{ error: string }>());
export const selectStore = createAction('[Stores] Select Store', props<{ storeId: number }>());

export const loadExemptions = createAction('[Exemptions] Load Exemptions', props<{ storeId: number }>());
export const loadExemptionsSuccess = createAction('[Exemptions] Load Exemptions Success', props<{ data: ExemptionDto }>());
export const loadExemptionsFailure = createAction('[Exemptions] Load Exemptions Failure', props<{ error: string }>());
export const selectExemption = createAction ('[Exemptions] Select Exemption', props<{ exemptionId: number }>());
export const queryExemptions = createAction ('[Exemptions] Query Exemptions', props<{ query: string }>());
export const clearExemptionsQuery = createAction ('[Exemptions] Clear Exemptions Query');
export const pageChange = createAction ('[Exemptions] Page Change Event', props<{pageSize: number}>());

export const querySPAEligibility = createAction('[SPA] Query SPA Eligibility', props<{query: SPAQuery}>());
export const querySPAEligibilitySuccess = createAction('[SPA] Query SPA Eligibility Success', props<{data: EligibilityResultDto}>());
export const querySPAEligibilityFailure = createAction('[SPA] Query SPA Eligibility Failure', props<{ error: string }>());
