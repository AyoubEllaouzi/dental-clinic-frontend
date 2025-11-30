import { Routes } from '@angular/router';
import {HomeComponent} from './features/public/components/home/home.component';
import {DentistComponent} from './features/dentist/components/dentist.component';
import {PatientComponent} from './features/patient/components/patient.component';
import {DentistFormComponent} from './features/dentist/components/dentist-form/dentist-form.component';
import {ProfileComponent} from './features/dentist/components/profile/profile.component';
import {PatientFormComponent} from './features/patient/components/patient-form/patient-form.component';
import {PatientProfileComponent} from './features/patient/components/patient-profile/patient-profile.component';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent,
    title: 'Home Page'
  },
  //Patient
  {
    path: 'patients',
    component: PatientComponent,
    title: 'Patients',
  },
  {
    path: 'patient/create',
    component: PatientFormComponent,
    title: 'Create Patient',
  },
  {
    path: 'patient/update/:id',
    component: PatientFormComponent,
    title: 'Update Patient'
  },
  {
    path: 'patient/profile',
    component: PatientProfileComponent,
    title: 'Profile Patient'
  },
  //dentist
  {
    path: 'dentists',
    component: DentistComponent,
    title: 'Dentists'
  },
  {
    path: 'dentist/create',
    component: DentistFormComponent,
    title: 'Create Dentist'
  },
  {
    path: 'dentist/update/:id',
    component: DentistFormComponent,
    title: 'Update Dentist'
  },
  {
    path: 'dentist/profile',
    component: ProfileComponent,
    title: 'Profile Dentist'
  }
];
