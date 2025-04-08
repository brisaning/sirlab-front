import { Component } from '@angular/core';

@Component({
  selector: 'app-ver-cotizador',
  templateUrl: './ver-cotizador.component.html',
  styleUrls: ['./ver-cotizador.component.scss']
})
export class VerCotizadorComponent {
  tap='cotizador';

  constructor( ) { }

  verOrganizacion() {
    sessionStorage.setItem('origen', 'verOrganizacion');
    this.tap = 'miorganizacion';
  }
}
