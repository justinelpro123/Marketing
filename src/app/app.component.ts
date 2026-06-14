import { Component } from '@angular/core';
import { GymLandingComponent } from './components/gym-landing/gym-landing.component'; // <--- Importación

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [GymLandingComponent], // <--- Agrégalo aquí
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'pagina_gym';
}