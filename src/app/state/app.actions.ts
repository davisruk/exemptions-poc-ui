import { createAction, props } from '@ngrx/store';
import { StoreDto, ExemptionDto, SPAQuery, EligibilityResultDto } from './models';

export const loadStores = createAction('[App] Load Stores');
export const loadStoresSuccess = createAction('[App] Load Stores Success', props<{ stores: StoreDto[] }>());
export const loadStoresFailure = createAction('[App] Load Stores Failure', props<{ error: string }>());
export const selectStore = createAction('[App] Select Store', props<{ storeId: number }>());

export const loadExemptions = createAction('[App] Load Exemptions', props<{ storeId: number }>());
export const loadExemptionsSuccess = createAction('[App] Load Exemptions Success', props<{ data: ExemptionDto }>());
export const loadExemptionsFailure = createAction('[App] Load Exemptions Failure', props<{ error: string }>());
export const selectExemption = createAction ('[App] Select Exemption', props<{ exemptionId: number }>());

export const querySPAEligibility = createAction('[App] Query SPA Eligibility', props<{query: SPAQuery}>());
export const querySPAEligibilitySuccess = createAction('[App] Query SPA Eligibility Success', props<{data: EligibilityResultDto}>());
export const querySPAEligibilityFailure = createAction('[App] Query SPA Eligibility Failure', props<{ error: string }>());
