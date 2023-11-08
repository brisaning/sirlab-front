import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboardOec',
  templateUrl: './dashboardOec.component.html',
  styleUrls: ['./dashboardOec.component.scss'],
})
export class dashboardOecComponent {
  constructor(private router: Router) {}
  btnSimulator() {
    this.router.navigate(['/Langing/simulator']);
  }
}
