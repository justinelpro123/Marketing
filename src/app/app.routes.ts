import { Routes } from '@angular/router';
import { GymLandingComponent } from './components/gym-landing/gym-landing.component';
import { NosotrosComponent } from './nosotros/nosotros.component';
import { InscripcionComponent } from './inscripcion/inscripcion.component'; 
// 1. Importamos con el nombre correcto de la clase (singular)
import { InstalacionComponent } from './instalacion/instalacion.component';
import { SuplementosComponent } from './suplementos/suplementos.component'; // 
export const routes: Routes = [
  { path: '', component: GymLandingComponent }, 
  { path: 'nosotros', component: NosotrosComponent },
  { path: 'inscripcion', component: InscripcionComponent }, 
  // 2. Usamos el componente correcto aquí
  { path: 'instalaciones', component: InstalacionComponent },
  { path: 'suplementos', component: SuplementosComponent },
  // 3. ¡Importante! La ruta comodín siempre va al final de la lista
  { path: '**', redirectTo: '', pathMatch: 'full' }
];