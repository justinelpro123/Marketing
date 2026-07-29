import { Component } from '@angular/core';
import { RouterOutlet, RouterModule, Router } from '@angular/router'; 
import { CommonModule } from '@angular/common'; // <--- Importamos CommonModule para usar ngClass e ngIf

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterModule, CommonModule], // <--- Añadimos CommonModule al arreglo
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'pagina_gym';
  isMenuOpen = false; // <--- Variable para controlar el menú móvil

  // <--- Inyectamos el Router para la navegación desde el botón
  constructor(private router: Router) {}

  // <--- Función para el botón de "¡Inscríbete ya!"
  irAInscripcion() {
    this.router.navigate(['/inscripcion']);
  }

  // <--- Función para el botón hamburguesa
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }
}