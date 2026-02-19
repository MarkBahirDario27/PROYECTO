import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { PermisosService } from '../../services/permisos';

@Component({
  selector: 'app-privilegios-usuario',
  standalone: true,
  imports: [],
  templateUrl: './privilegios-usuario.html',
  styleUrl: './privilegios-usuario.css'
})
export class PrivilegiosUsuarioComponent {

  constructor(
    private router: Router,
    private permisosService: PermisosService
  ) {}

  finalizar() {
    const checkGestionar = document.getElementById('p2') as HTMLInputElement;
    const checkCancelar = document.getElementById('p4') as HTMLInputElement;
    
    this.permisosService.actualizarPermisos(
      checkGestionar?.checked || false, 
      checkCancelar?.checked || false
    );
    
    this.router.navigate(['/gestion-reservas']);
    alert('Configuración de privilegios guardada con éxito.');

    this.permisosService.setPermisoCancelar(checkCancelar.checked);
    alert('Configuración guardada.');
    
    this.router.navigate(['/gestion-disponibilidad']);
  }
}