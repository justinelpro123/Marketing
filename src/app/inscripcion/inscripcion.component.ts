import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router'; // Para leer la URL y tener botón de volver

@Component({
  selector: 'app-inscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink], // Importamos FormsModule para el formulario
  templateUrl: './inscripcion.component.html',
  styleUrls: ['./inscripcion.component.css']
})
export class InscripcionComponent implements OnInit {
  formData = {
    nombre: '',
    apellido: '',
    plan: '',
    objetivo: ''
  };

  // Necesitamos inyectar ActivatedRoute para leer los parámetros
  constructor(private route: ActivatedRoute) {}

  ngOnInit() {
    // Escuchamos la URL para ver si trae el parámetro "plan"
    this.route.queryParams.subscribe(params => {
      if (params['plan']) {
        this.formData.plan = params['plan']; // Autoseleccionamos el plan
      }
    });
  }

  onSubmitForm() {
    // 1. Número de WhatsApp del dueño del gym 
    // IMPORTANTE: Debe llevar el código de país (51 para Perú) sin el símbolo '+'
    const numeroWhatsApp = '51900325437'; // Reemplaza con el número real

    // 2. Armamos el mensaje usando saltos de línea (\n) y negritas de WhatsApp (*)
    const mensaje = `¡Hola! Quiero inscribirme en el gimnasio.\n\n*Datos de inscripción:*\n *Nombre:* ${this.formData.nombre} ${this.formData.apellido}\n *Plan:* ${this.formData.plan}\n *Objetivo:* ${this.formData.objetivo}`;

    // 3. Convertimos el texto para que la URL lo pueda leer correctamente (transforma espacios y saltos de línea)
    const textoCodificado = encodeURIComponent(mensaje);

    // 4. Creamos el enlace oficial de WhatsApp
    const urlWA = `https://wa.me/${numeroWhatsApp}?text=${textoCodificado}`;

    // 5. Abrimos WhatsApp en una nueva pestaña
    window.open(urlWA, '_blank');
  }
}