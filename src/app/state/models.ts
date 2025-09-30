export interface StoreDto {
  id: number;
  name: string;
  regionId: number;
  regionName: string;
}

export interface ExemptionEntryDto {
  id: number;
  code: string;
  name: string;
}

export interface ExemptionDto {
  storeId: number;
  storeName: string;
  regionId: number;
  regionName: string;
  // full set of exemptions for a store
  exemptions: ExemptionEntryDto[];
}

export interface ExemptionTableDataControl {
  searchCriteria: string;
  pageSizeOptions: number[];
  pageSize: number;
  // partial set of exemptions based on search criteria
  currentExemptionList: ExemptionEntryDto[] 
}

export interface SPAQuery {
  storeId: number;
  exemptionCode: string;
  dob: Date | string;
  sex?: string | null;
  asOf?: Date | string | null;
}

export interface EligibilityResultDto {
  eligible: boolean;
  reason: string;
  spaDate: Date;
}