import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { EmployeeService } from "../../services/employee.service";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { FormGroup, FormControl, Validators } from "@angular/forms";
import { user } from "../shared/models/Employee";

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [FormsModule, ReactiveFormsModule],
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.scss']
})
export class EmployeeEditComponent implements OnInit {
  user: user = {
    name: '',
    email: ''
  };
  id: string = '';

  // FormGroup pour la validation
  employeeForm = new FormGroup({
    name: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email])
  });

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.id = id;

      this.employeeService.getUserById(id).subscribe({
        next: (res: any) => {
          // Pré-remplir le modèle user directement
          this.user = res.data ?? res;
          console.log("User fetched:", this.user);

          // ⚡ setTimeout pour attendre 500ms avant d'afficher le formulaire
          setTimeout(() => {
            this.user = this.user; // le formulaire s'affiche ici
          }, 500);
        },
        error: (err) => console.error("Error fetching user:", err)
      });
    }
  }

  updateUser() {
    if (this.employeeForm.invalid) {
      alert("Veuillez remplir tous les champs !");
      return;
    }

    const payload = this.employeeForm.value;

    this.employeeService.updateUserById(this.id, payload).subscribe({
      next: (res) => {
        console.log("User updated successfully:", res);
        this.router.navigate(['/accueil']);
      },
      error: (err) => {
        console.error("Error updating user:", err);
        alert("Erreur lors de la mise à jour !");
      }
    });
  }

  goToAccueil() {
    this.router.navigate(['/accueil']);
  }
}
