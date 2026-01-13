import { Routes } from '@angular/router';
import { EmployeeComponent } from "./pages/employee/employee.component";
import { EmployeeFormComponent } from "./pages/employee-form/employee-form.component";

export const routes: Routes = [
  { path: '', redirectTo: '/accueil', pathMatch: 'full' },  // Page par défaut
  { path: 'accueil', component: EmployeeComponent },
  { path: 'form', component: EmployeeFormComponent },
];
