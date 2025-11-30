import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DentistResponse } from '../../modules/DentistResponse';
import { DentistService } from '../../services/DentistService';

@Component({
  standalone: true,
  selector: 'app-dentist-list',
  imports: [],
  templateUrl: './dentist-list.component.html',
  styleUrls : ['./dentist-list.component.css']
})
export class DentistListComponent implements OnInit {
 router: Router = inject(Router);
 dentistService: DentistService = inject(DentistService);

 dentists: DentistResponse[] = [];
 totalOfDentists: number = 0;

 ngOnInit(){
   this.loadDentistList();
   this.loadTotalDentists();
 }

 loadTotalDentists() {
   this.dentistService.count().subscribe({
     next: (data) => this.totalOfDentists = data,
     error: (err) => console.log(err),
   })
 }

 loadDentistList() {
   this.dentistService.getAllDentists().subscribe({
     next: (data: DentistResponse[]) => this.dentists = data,
     error: (err) => console.log(err)
   });
 }

  deleteDentist(id: string) {
   this.dentistService.deleteDentist(id).subscribe({
     next: (): void => {
       this.loadDentistList();
       this.loadTotalDentists();
       this.router.navigate(['dentists']);
     },
     error: (err) => console.log(err)
   })
  }

  updateDentist(id: string) {
    this.router.navigate(['dentist/update', id]);
  }
}
