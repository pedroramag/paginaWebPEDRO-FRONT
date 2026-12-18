import { Component } from '@angular/core';
import { OptionSelectionComponent } from '../../../options/option-selection-component/option-selection-component';

@Component({
  selector: 'app-home-certifications',
  imports: [OptionSelectionComponent],
  templateUrl: './home-certifications.html',
  styleUrl: './home-certifications.css',
})
export class HomeCertifications {
  vistaSeleccionada: 'TODO' | 'IA' | 'CYBERSECURITY' = 'TODO';

  seleccionarVista(vista: 'TODO' | 'IA' | 'CYBERSECURITY'): void {
    this.vistaSeleccionada = vista;
  }
}
