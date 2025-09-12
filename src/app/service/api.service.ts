import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { StoreDto, ExemptionDto } from '../state/models';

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
}
