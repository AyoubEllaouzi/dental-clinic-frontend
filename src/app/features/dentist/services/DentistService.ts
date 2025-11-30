import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiService } from '../../../../services/api.service';
import { DentistRequest } from '../modules/DentistRequest';
import { DentistResponse } from '../modules/DentistResponse';

@Injectable({
  providedIn: 'root'
})
export class DentistService {
  endpoint: string = 'dentists';
  apiService: ApiService= inject(ApiService);

  createDentist(patient: DentistRequest): Observable<DentistResponse> {
    return this.apiService.post<DentistResponse>(this.endpoint, patient);
  }

  updateDentist(id: string, dentist: DentistRequest): Observable<DentistResponse> {
    return this.apiService.put<DentistResponse>(`${this.endpoint}/${id}`, dentist);
  }

  getAllDentists(): Observable<DentistResponse[]> {
    return this.apiService.get<DentistResponse[]>(this.endpoint);
  }

  getDentistById(id: string): Observable<DentistResponse> {
    return this.apiService.get<DentistResponse>(`${this.endpoint}/${id}`);
  }

  deleteDentist(id: string): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  count() {
    return this.apiService.get<number>(`${this.endpoint}/count`);
  }
}
