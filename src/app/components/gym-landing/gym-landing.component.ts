import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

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
  imports: [CommonModule],
  templateUrl: './gym-landing.component.html',
  styleUrls: ['./gym-landing.component.css']
})
export class GymLandingComponent implements OnInit, OnDestroy {
  // Estado para el menú lateral derecho
  isMenuOpen: boolean = false;

  // Estado para el carrusel automático de imágenes
  currentSlide: number = 0;
  slideInterval: any;

// Lista de imágenes promocionales locales que se moverán solas
  // NOTA: Asegúrate de guardar estas imágenes dentro de la carpeta 'public' o 'src/assets' de tu proyecto
  slides: string[] = [
    '/banner1.jpg',
    '/banner2.jpg',
    '/banner3.jpg'
  ];
  plans: GymPlan[] = [
    {
      name: 'Plan Interdiario',
      price: 70,
      benefits: [
        'Entrenamiento de maquina',
        'Acceso ilimitado a áreas de peso libre e integrado',
        'Clases con 12 Sesiones'
        
      ],
      isFeatured: false
    },
    {
      name: 'Plan Diario',
      price: 75,
      discountNote: '100% DE DESCUENTO EN MATRÍCULA',
      benefits: [
        'Entrena en cualquier momento del día',
        'Acceso ilimitado a todas las áreas de máquinas',
        'Clases guiadas',
        'Beneficios de poder venir 2 veces al día'
      ],
      isFeatured: true
    },

    {
      name: 'Plan Airobico',
      price: 60,
      
      benefits: [
        'Airobico y danza guiado'
        
      ],
      isFeatured: false
    },

    {
      name: 'Plan Airobico + Maquinas',
      price: 100,
      
      benefits: [
        'Airobico y danza guiado',
        
        'Entrena en cualquier momento del día',
        'Acceso ilimitado a todas las áreas de máquinas',
        'Beneficios de poder venir 2 veces al día'
        
      ],
      isFeatured: true
    }
  ];

  ngOnInit() {
    // Inicia el movimiento automático del carrusel cada 4 segundos
    this.slideInterval = setInterval(() => {
      this.nextSlide();
    }, 4000);
  }

  ngOnDestroy() {
    // Limpia el intervalo cuando el componente se destruye para evitar problemas de memoria
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
  }

  // Funciones para controlar el menú lateral
  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  // Funciones para el carrusel
  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.slides.length;
  }

  setSlide(index: number) {
    this.currentSlide = index;
  }

  selectPlan(planName: string) {
    alert(`¡Gracias por tu interés! Has seleccionado el ${planName}.`);
  }
}