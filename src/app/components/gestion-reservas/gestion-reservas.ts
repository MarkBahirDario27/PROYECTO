import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { PermisosService } from '../../services/permisos';

@Component({
  selector: 'app-gestion-reservas',
  standalone: true,
  templateUrl: './gestion-reservas.html',
  styleUrl: './gestion-reservas.css'
})
export class GestionReservasComponent implements OnInit {
  
  constructor(private permisos: PermisosService, private router: Router) {}

  ngOnInit() {
    if (!this.permisos.puedeCancelar) {
      alert('No tienes privilegios para cancelar reservas. Contacta al Admin.');
      this.router.navigate(['/registro-admin']);
    }
  }

  confirmar() {
    alert('Reserva cancelada correctamente.');
  }
}