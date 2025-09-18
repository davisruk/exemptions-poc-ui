import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreDto, ExemptionDto, EligibilityResultDto, SPAQuery } from '../state/models';
import { formatDate } from '@angular/common';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = '/api';
  constructor(private http: HttpClient) {}

  getStores(): Observable<StoreDto[]> {
    return this.http.get<StoreDto[]>(`${this.base}/stores`);
  }

  getExemptions(storeId: number): Observable<ExemptionDto> {
    return this.http.get<ExemptionDto>(`${this.base}/stores/${storeId}/exemptions`);
  }

  getSPADetails(query: SPAQuery): Observable<EligibilityResultDto> {
    const rawParams: Record<string, string> = {
      storeId: String(query.storeId),
      exemptionCode: query.exemptionCode,
      dob: this.extractDateAsString(query.dob),
      ...(query.sex ? {sex: query.sex} : {}),
      ...(query.asOf ? {asOf: this.extractDateAsString(query.asOf)} : {}),
    };
    
    const params = new HttpParams({fromObject: rawParams});

    return this.http.get<EligibilityResultDto>(`${this.base}/eligibility`, {params});
  }

  private extractDateAsString(d: Date|string): string {
    var dateStr: string;
    if (d instanceof Date) {
      dateStr = formatDate(d, 'yyyy-MM-dd', 'en-GB');
    } else {
      dateStr = d;
    }
    return dateStr;
  }
}
