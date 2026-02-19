import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-incidencias',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './incidencias.html',
  styleUrl: './incidencias.css'
})
export class Incidencias {

  enviarIncidencia() {
    alert('¡Gracias por tus comentarios! Tu incidencia ha sido enviada.');
  }

}