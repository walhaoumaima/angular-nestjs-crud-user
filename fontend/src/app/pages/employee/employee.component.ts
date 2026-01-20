import { Component, OnInit } from '@angular/core';
import { EmployeeService } from "../../services/employee.service";
import { CommonModule } from "@angular/common";
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss'
})
export class EmployeeComponent implements OnInit {
  open = false;
  tabs:  any = [];

  constructor(private employeeService: EmployeeService) { }

  ngOnInit(): void {
    this.getUsers()
  }

  getUsers() {

    this.employeeService.getUsers().subscribe({
      next: (response) => {
        this.tabs = response;
        this.open = true;
      },
      error: (error) => {
        console.error('Error fetching users:', error);
      }
    });

  }

  delete(id: string) {
    this.employeeService.deleteUserById(id).subscribe({
      next: (response) => {
        console.log('User deleted successfully:', response);
        this.getUsers();
      },
      error: (error) => {
        console.error('Error deleting user:', error);
      }
    });
    
  }


}
