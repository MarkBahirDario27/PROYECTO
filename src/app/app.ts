import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router'; // Importa esto

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet], // Solo necesitamos RouterOutlet aquí ahora
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {
  title = 'PrimerEntregable';
}