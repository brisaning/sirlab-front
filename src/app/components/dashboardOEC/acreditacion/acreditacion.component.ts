import { Component } from '@angular/core';
import { DataService } from 'src/app/services/common/data.service';

@Component({
  selector: 'app-acreditacion',
  templateUrl: './acreditacion.component.html',
  styleUrls: ['./acreditacion.component.scss']
})
export class AcreditacionComponent {

  constructor(private dataService: DataService) {

  }
  step1: boolean = true;
  step2: boolean = false;
  step3: boolean = false;
  step4: boolean = false;
  step5: boolean = false;
  step6: boolean = false;
  step7: boolean = false;
  active_step_1: string = 'disabled';
  active_step_2: string = 'disabled';
  active_step_3: string = 'active';
  active_step_4: string = 'disabled';
  active_step_5: string = 'disabled';
  active_step_6: string = 'disabled';
  active_step_7: string = 'disabled';

  ngOnInit() {
    this.dataService.getSharedData().subscribe((data) => {
      if (data === 'step1_complete') {
        this.step1 = false;
        this.step2 = true;
        this.active_step_1 = 'disabled';
        this.active_step_2 = 'active';
      }
    });
  }
}
