import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-pago',
  standalone: true,
  imports: [],
  templateUrl: './pago.html',
  styleUrl: './pago.css'
})
export class Pago {
  
  constructor(private router: Router) {}
  
  procesarPago() {
    alert('¡Pago realizado con éxito!');
    this.router.navigate(['/mis-reservas']); 
  }
}