import { Component } from '@angular/core';

@Component({
  selector: 'app-ticket-alojamiento',
  standalone: true,
  imports: [],
  templateUrl: './ticket-alojamiento.html',
  styleUrl: './ticket-alojamiento.css'
})
export class TicketAlojamientoComponent {

  descargar() {
    alert('Tu ticket se está descargando...');
    window.print();
  }

}