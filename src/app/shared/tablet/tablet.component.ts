import { Component, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-tablet',
  templateUrl: './tablet.component.html',
  styleUrls: ['./tablet.component.scss']
})
export class TabletComponent implements OnInit{

  @Input() data: any[] = [];
  @Input() onRowClick: Function | undefined;

  constructor(){}

  ngOnInit(): void {

  }

}
