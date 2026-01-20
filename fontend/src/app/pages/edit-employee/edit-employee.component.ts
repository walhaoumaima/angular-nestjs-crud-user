import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from "@angular/router";
import { EmployeeService } from "../../services/employee.service";
import { FormsModule } from "@angular/forms";
import { user } from "../shared/models/Employee";

@Component({
  selector: 'app-edit-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './edit-employee.component.html',
  styleUrls: ['./edit-employee.component.scss']
})
export class EmployeeEditComponent implements OnInit {
  id!: string;
  user!: user;

  constructor(
    private route: ActivatedRoute,
    private service: EmployeeService,
    private router: Router
  ) {}

  ngOnInit() {
  
    // Récupération de l'ID depuis l'URL
    this.id = this.route.snapshot.paramMap.get('id')!;
    console.log("User ID:", this.id);

    if (this.id) {
      // Récupération des données de l'utilisateur
      this.service.getUserById(this.id).subscribe({
        next: (res) => {
          // On stocke temporairement les données
          const fetchedUser = res.data ?? res;
          console.log("User fetched:", fetchedUser);

          // On attend 500ms avant d'assigner à "this.user"
          setTimeout(() => {
            this.user = fetchedUser; // Le formulaire s'affiche ici
          }, 500);

        },
        
        error: (err) => {
          console.error("Error fetching user:", err);
        }
      });
    }
  }

  updateUser() {
    if (!this.user) return;

    // 🔹 Crée un payload sans l'ID pour Prisma
    const payload = {
      name: this.user.name,
      email: this.user.email
    };

    console.log("Données envoyées :", payload);

    this.service.updateUserById(this.id, payload).subscribe({
      next: (res) => {
        console.log("User updated successfully:", res);
        this.router.navigate(['/accueil']);
      },
      error: (err) => console.error("Error updating user:", err)
    });
  }
  goToAccueil() {
  this.router.navigate(['/accueil']);
}

}
