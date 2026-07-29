import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-instalacion', 
  standalone: true,
  imports: [CommonModule],
  templateUrl: './instalacion.component.html', /* ¡Corregido a singular! */
  styleUrls: ['./instalacion.component.css']   /* ¡Corregido a singular! */
})
export class InstalacionComponent {
  // Aquí pones las rutas de las fotos de tu gimnasio
  fotos = [
    { url: '/Pesas.jpg', descripcion: 'Zona de Pesas Libres' },
    { url: '/Maquina.jpg', descripcion: 'Zona de maquinas' },
    { url: '/Maquina_1.jpg', descripcion: 'Zona de maquinas' },
    { url: '/Maquina_2.jpg', descripcion: 'Zona de maquinas' },
    { url: '/PrimerPiso1.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/PrimerPiso2.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/PrimerPiso3.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/PrimerPiso4.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/SegundoPiso1.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/SegundoPiso2.jpeg', descripcion: 'Zona de maquinas' },
    { url: '/SegundoPiso3.jpeg', descripcion: 'Zona de Airobicos' },
    { url: '/SegundoPiso4.jpeg', descripcion: 'Zona de maquinas' }

  ];
}