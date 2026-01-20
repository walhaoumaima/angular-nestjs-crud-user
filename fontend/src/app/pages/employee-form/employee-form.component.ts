import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators,  } from '@angular/forms';
import { EmployeeService } from "../../services/employee.service";
import { Router,  } from '@angular/router';

@Component({
  selector: 'app-employee-form',
  standalone: true,
  imports: [ FormsModule , ReactiveFormsModule], // <-- IMPORTANT
  templateUrl: './employee-form.component.html',
  styleUrls: ['./employee-form.component.scss']
})
export class EmployeeFormComponent implements OnInit {
  isReady: boolean = false;
  employeeForm!: FormGroup;

ngOnInit() {
    this.employeeForm = new FormGroup({
      name: new FormControl('', Validators.required),
      email: new FormControl('', [Validators.required, Validators.email]),
    });
    // Cas A : Chargement simple (simulation)
    setTimeout(() => {
      this.isReady = true; 
    }, 500);
  }
  constructor(
    private employeeService: EmployeeService,
    private router: Router,
  ) {}

  addUser() {
    this.employeeService.createUser(this.employeeForm.value).subscribe({
      next: () => {
        console.log('User added successfully', this.employeeForm.value);
        this.router.navigate(['/accueil']);
      },
      error: (err) => {
        console.error(err);
      },
    });
  }
  goToAccueil() {
  this.router.navigate(['/accueil']);
}

}