import {Component, inject, OnInit} from '@angular/core';
import {PatientService} from '../../services/PatientService';
import {PatientResponse} from '../../modules/PatientResponse';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Route, Router} from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-form',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './patient-form.component.html',
  styleUrl: './patient-form.component.css'
})
export class PatientFormComponent implements OnInit{
  patientService: PatientService = inject(PatientService);
  patient: PatientResponse | null = null;
  formBuilder: FormBuilder = inject(FormBuilder);
  router: Router = inject(Router);
  id: string | null = null;
  isLoading: boolean = false;
  route: ActivatedRoute = inject(ActivatedRoute);

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      if (this.id) {
        this.loadPatientForForme(this.id);
      }
    });
  }

  patientForm = this.formBuilder.group({
    firstName: [''],
    lastName: [''],
    email: [''],
    phone: [''],
    address: [''],
    dateOfBirth: [''],
    socialSecurityNumber: [''],
    gender: [''],
    emergencyContact: [''],
    emergencyPhone: [''],
  })

 loadPatientForForme(id: string) {
    this.patientService.getPatientById(id).subscribe({
      next: (data: PatientResponse) => this.patientForm.patchValue(data),
      error: (err) => console.log(err),
      complete: () : boolean => this.isLoading = false
    })
 }

  submit() {
    this.isLoading = true;
    const patient = this.patientForm.value as PatientResponse;

    const request$ = this.id
    ? this.patientService.updatePatient(this.id, patient)
    : this.patientService.createPatient(patient);

    request$.subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['patients']);
      },
      error: (err) => {
        console.error(err);
        this.isLoading = false;
      }
    });
  }

  cancel() {
    this.router.navigate(['patients']);
  }

}
