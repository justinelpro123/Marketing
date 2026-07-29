import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router'; // <--- Quitamos RouterLink, dejamos solo Router

interface GymPlan {
  name: string;
  price: number;
  discountNote?: string;
  benefits: string[];
  isFeatured: boolean;
}

@Component({
  selector: 'app-gym-landing',
  standalone: true,
  imports: [CommonModule], // <--- Quitamos RouterLink de aquí también
  templateUrl: './gym-landing.component.html',
  styleUrls: ['./gym-landing.component.css']
})
export class GymLandingComponent implements OnInit, OnDestroy {
  currentSlide: number = 0;
  slideInterval: any;

  slides: string[] = ['/banner1.jpg', '/banner2.jpg', '/banner3.jpg'];

  plans: GymPlan[] = [
    { name: 'Plan Interdiario', price: 70, benefits: ['Entrenamiento de maquina', 'Acceso ilimitado a áreas de peso libre e integrado', 'Clases con 12 Sesiones'], isFeatured: false },
    { name: 'Plan Diario', price: 75, discountNote: '100% DE DESCUENTO EN MATRÍCULA', benefits: ['Entrena en cualquier momento del día', 'Acceso ilimitado a todas las áreas de máquinas', 'Clases guiadas', 'Beneficios de poder venir 2 veces al día'], isFeatured: true },
    { name: 'Plan Airobico', price: 60, benefits: ['Airobico y danza guiado'], isFeatured: false },
    { name: 'Plan Airobico + Maquinas', price: 100, benefits: ['Airobico y danza guiado', 'Entrena en cualquier momento del día', 'Acceso ilimitado a todas las áreas de máquinas', 'Beneficios de poder venir 2 veces al día'], isFeatured: true }
  ];

  // Inyectamos el Router en el constructor para poder navegar
  constructor(private router: Router) {}

  ngOnInit() {
    this.slideInterval = setInterval(() => { this.nextSlide(); }, 4000);
  }

  ngOnDestroy() {
    if (this.slideInterval) clearInterval(this.slideInterval);
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  setSlide(index: number) {
    this.currentSlide = index;
  }

  // Navega a /inscripcion y le pasa el plan por la URL
  irAInscripcion(planSeleccionado: string = '') {
    this.router.navigate(['/inscripcion'], { queryParams: { plan: planSeleccionado } });
  }
}