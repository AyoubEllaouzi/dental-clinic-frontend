import {Component, inject, OnInit} from '@angular/core';
import {PatientResponse} from '../../modules/PatientResponse';
import {PatientService} from '../../services/PatientService';
import {Router} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-patient-list',
  imports: [],
  templateUrl: './patient-list.component.html',
  styleUrls: ['./patient-list.component.css']
})
export class PatientListComponent implements OnInit {
  patientService: PatientService = inject(PatientService);
  router: Router = inject(Router);

  patients: PatientResponse[] = [];
  totalOfPatients: number = 0;

  ngOnInit() {
    this.loadPatientList();
    this.loadTotalPatients()
  }

  loadTotalPatients() {
    this.patientService.count().subscribe({
      next: (data) => this.totalOfPatients = data,
      error: (err) => console.log(err),
    });
  }
  loadPatientList() {
    this.patientService.getAllPatients().subscribe({
      next: (data: PatientResponse[]) => this.patients = data,
      error: (err) => console.log(err)
    })
  }

  deletePatient(id: string) {
    this.patientService.deletePatient(id).subscribe({
      next: (): void => {
        this.loadPatientList();
        this.loadTotalPatients();
        this.router.navigate(['/patients']);
      },
      error: (err) => console.error(err)
    })
  }

  updatePatient(id: string) {
    this.router.navigate(['/patient/update/', id]);
  }
}
