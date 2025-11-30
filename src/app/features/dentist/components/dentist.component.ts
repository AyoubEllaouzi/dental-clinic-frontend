import {Component, inject} from '@angular/core';
import {Router, RouterLink, RouterOutlet} from '@angular/router';
import {DentistListComponent} from './dentist-list/dentist-list.component';

@Component({
  standalone:true,
  selector: 'app-dentist',
  imports: [
    RouterLink,
    RouterOutlet,
    DentistListComponent
  ],
  templateUrl: './dentist.component.html',
  styleUrls: ['./dentist.component.css']
})

export class DentistComponent {
  router = inject(Router);

  search() {
    console.log('search dentist');
  }

  createPatient() {
    this.router.navigate(['dentist/create']);
  }

  profile() {
    this.router.navigate(['sentist/profile']);
  }
}
