import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-registro-admin',
  standalone: true,
  imports: [],
  templateUrl: './registro-admin.html',
  styleUrl: './registro-admin.css'
})
export class RegistroAdminComponent {

  constructor(private router: Router) {}

  irSiguiente() {
    this.router.navigate(['/gestion-disponibilidad']);
  }

  verDetalles() {
    this.router.navigate(['/detalles']);
  }

}