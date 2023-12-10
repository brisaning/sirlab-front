import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-alcance',
  templateUrl: './alcance.component.html',
  styleUrls: ['./alcance.component.scss']
})
export class AlcanceComponent {

  @Input()
  idSolicitud!: string;

}
