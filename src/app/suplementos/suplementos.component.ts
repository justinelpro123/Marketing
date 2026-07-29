import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-suplementos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './suplementos.component.html',
  styleUrls: ['./suplementos.component.css']
})
export class SuplementosComponent {
  // Término de búsqueda conectado al input
  textoBusqueda: string = '';

  // Arreglo dinámico de tus productos
  productos = [
    {
      id: 1,
      nombre: 'NITRO WHEY - 1.1KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Proteína de suero de leche de rápida absorción para el desarrollo de masa muscular magra.',
      precio: 159.00,
      imagen: '/NITROWHEY.png',
      etiqueta: 'Recomendado',
      claseEtiqueta: 'badge'
    },
    {
      id: 2,
      nombre: 'WHEY PRO PROTEIN - 1.1KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Proteína de suero de leche de rápida absorción para el desarrollo de masa muscular magra.',
      precio: 159.00,
      imagen: '/WHEYPRO.png',
      etiqueta: 'Top Ventas',
      claseEtiqueta: 'badge top-seller'
    },
    {
      id: 3,
      nombre: 'BIGM - 2KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Proteína de suero de leche de para etapas de volumen.',
      precio: 99.00,
      imagen: '/UNBIGM.png',
      etiqueta: null,
      claseEtiqueta: ''
    },
    {
      id: 4,
      nombre: 'ISO WHEY - 1.1KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Suplementos de calidad con proteínas ISO, creatina, aminoácidos y vitaminas. Productos certificados, bajos en grasa y lactosa, ideales para mejorar tu rendimiento, ganar masa muscular y cuidar tu salud.',
      precio: 140.00,
      imagen: '/ISOWHEY90.png',
      etiqueta: 'Recomendado',
      claseEtiqueta: 'badge'
    },
    {
      id: 5,
      nombre: 'NITRO WHEY - 3KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Proteína de suero de leche de rápida absorción para el desarrollo de masa muscular magra.',
      precio: 189.00,
      imagen: '/NITROWHEYSACO.png',
      etiqueta: 'Recomendado',
      claseEtiqueta: 'badge'
    },
    {
      id: 6,
      nombre: 'ISO WHEY - 5KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Suplementos de calidad con proteínas ISO, creatina, aminoácidos y vitaminas. Productos certificados, bajos en grasa y lactosa, ideales para mejorar tu rendimiento, ganar masa muscular y cuidar tu salud.',
      precio: 355.00,
      imagen: '/isoWHEYsaco.png',
      etiqueta: 'Recomendado',
      claseEtiqueta: 'badge'
    },
    {
      id: 7,
      nombre: 'BIGM - 5KG - UNIVERSE NUTRITION',
      categoria: 'Proteínas',
      descripcion: 'Proteína de suero de leche de para etapas de volumen.',
      precio: 140.00,
      imagen: '/bigmSACO.png',
      etiqueta: 'Top Ventas',
      claseEtiqueta: 'badge top-seller'
    },
    {
      id: 8,
      nombre: 'ONE PRE NOX - 1kg - INNOVATE NUTRITION',
      categoria: 'Pre-Entrenamiento',
      descripcion: 'Pre-entreno con óxido nítrico que potencia tu energía, aumenta la fuerza y mejora la resistencia. Fórmula con cafeína, aminoácidos y creatina para un rendimiento explosivo y máxima concentración en cada entrenamiento.',
      precio: 110.00,
      imagen: '/ONENOX.png',
      etiqueta: 'Top Ventas',
      claseEtiqueta: 'badge top-seller'
    },
    {
      id: 9,
      nombre: 'BCAA´S - 1 KG - UNIVERSE NUTRITION',
      categoria: 'Aminoácidos',
      descripcion: 'BCAA en polvo sabor naranja, fórmula con leucina, isoleucina y valina para estimular la síntesis de proteínas, reducir la fatiga y acelerar la recuperación muscular. Incluye shaker para preparar fácilmente tu suplemento.',
      precio: 105.00,
      imagen: '/BCAA.png',
      etiqueta: 'Top Ventas',
      claseEtiqueta: 'badge top-seller'
    }
  ];

  // Función de filtro en tiempo real
  get productosFiltrados() {
    return this.productos.filter(producto => 
      producto.nombre.toLowerCase().includes(this.textoBusqueda.toLowerCase()) ||
      producto.categoria.toLowerCase().includes(this.textoBusqueda.toLowerCase())
    );
  }

  // Función al hacer clic en el botón
// Función al hacer clic en el botón de comprar
  comprarProducto(nombreProducto: string) {
    // Número de WhatsApp del Gym (incluye el código de país sin el símbolo +)
    const numeroWhatsApp = '51900325437'; 
    
    // El mensaje predeterminado que se enviará
    const mensaje = `Hola Pool Gym, me interesa adquirir el suplemento: ${nombreProducto}. ¿Me podrían dar más información para concretar la compra?`;
    
    // Creamos el enlace oficial de WhatsApp codificando el texto
    const url = `https://wa.me/${numeroWhatsApp}?text=${encodeURIComponent(mensaje)}`;
    
    // Abrimos el enlace en una pestaña nueva para no sacar al usuario de la página del gym
    window.open(url, '_blank');
  }
}