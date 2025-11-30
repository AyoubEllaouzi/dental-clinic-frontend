import { inject, Injectable } from '@angular/core';
import { ApiService } from '../../../../services/api.service';
import { Observable } from 'rxjs';
import { PatientRequest } from '../modules/PatientRequest';
import { PatientResponse } from '../modules/PatientResponse';

@Injectable({
  providedIn: 'root'
})
export class PatientService {
  endpoint: string = 'patients';
  apiService: ApiService= inject(ApiService);

  createPatient(patient: PatientRequest): Observable<PatientResponse> {
    return this.apiService.post<PatientResponse>(this.endpoint, patient);
  }

  updatePatient(id: string, patient: PatientRequest): Observable<PatientResponse> {
    return this.apiService.put<PatientResponse>(`${this.endpoint}/${id}`, patient);
  }

  getAllPatients(): Observable<PatientResponse[]> {
    return this.apiService.get<PatientResponse[]>(this.endpoint);
  }

  getPatientById(id: string): Observable<PatientResponse> {
    return this.apiService.get(`${this.endpoint}/${id}`);
  }

  deletePatient(id: string): Observable<void> {
    return this.apiService.delete<void>(`${this.endpoint}/${id}`);
  }

  count() {
    return this.apiService.get<number>(`${this.endpoint}/count`);
  }
}
