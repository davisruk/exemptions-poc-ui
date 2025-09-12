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
  exemptions: ExemptionEntryDto[];
}
