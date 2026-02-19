import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-busqueda-alojamiento',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './busqueda-alojamiento.html',
  styleUrl: './busqueda-alojamiento.css'
})
export class BusquedaAlojamientoComponent {
  listaHoteles = [
    { nombre: 'Hotel Luna', precio: 'S/70', estrellas: '★★★★☆' },
    { nombre: 'La Posada del Arte', precio: 'S/85', estrellas: '★★★★☆' },
    { nombre: 'Hotel Natura', precio: 'S/65', estrellas: '★★★☆☆' }
  ];
}