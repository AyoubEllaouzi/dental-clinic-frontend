import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule} from '@angular/forms';
import {ActivatedRoute, Router} from '@angular/router';
import {DentistService} from '../../services/DentistService';
import {DentistRequest} from '../../modules/DentistRequest';
import {DentistResponse} from '../../modules/DentistResponse';

@Component({
  selector: 'app-form',
  standalone: true,
  templateUrl: './dentist-form.component.html',
  imports: [
    ReactiveFormsModule
  ],
  styleUrls: ['./dentist-form.component.css']
})

export class DentistFormComponent implements OnInit {
  formBuilder: FormBuilder = inject(FormBuilder);
  router: Router = inject(Router);
  dentistService: DentistService = inject(DentistService);
  route: ActivatedRoute = inject(ActivatedRoute);
  id: string | null = null;
  isLoading: boolean = false;

  dentistForm = this.formBuilder.group({
    firstName: [''],
    lastName: [''],
    email: [''],
    phone: [''],
    address: [''],
    licenseNumber: [''],
    specialization: [''],
    hourlyRate: [''],
    officeHours: [''],
  });

  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.id = params.get('id');
      if (this.id) {
        this.loadDentistForFrom(this.id);
      }
    });
  }

  loadDentistForFrom(id: string) {
    this.dentistService.getDentistById(id).subscribe({
      next: (data: DentistResponse) => this.dentistForm.patchValue(data),
      error: (err) => console.log(err),
      complete: () => this.isLoading = false
    })
  }

  submit() {
    if (this.dentistForm.invalid) return;

    this.isLoading = true;
    const payload = this.dentistForm.value as DentistRequest;

    const request$ = this.id
      ? this.dentistService.updateDentist(this.id, payload)
      : this.dentistService.createDentist(payload);

    request$.subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['dentists']);
      },
      error: err => {
        this.isLoading = false;
        console.error(err);
      }
    });
  }

  cancel() {
    this.router.navigate(['dentists']);
  }

}
