import {Component, inject} from '@angular/core';
import {PatientListComponent} from './patient-list/patient-list.component';
import {Router} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-patient',
  imports: [
    PatientListComponent
  ],
  templateUrl: './patient.component.html',
  styleUrl: './patient.component.css'
})
export class PatientComponent {
  router: Router = inject(Router);
  addPatient() {
    this.router.navigate(['/patient/create']);
  }

  PatientProfile() {
    this.router.navigate(['/patient/profile']);
  }
}
