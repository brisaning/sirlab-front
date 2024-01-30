import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-consultar-acreditacion',
  templateUrl: './consultar-acreditacion.component.html',
  styleUrls: ['./consultar-acreditacion.component.scss']
})
export class ConsultarAcreditacionComponent {
  @Input()
  data: any
}
