import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss'],
})
export class ModalComponent {
  @Input() title: string = '';
  @Input() fields: any[] = [];
  @Input() buttons: any[] = [];
  @Output() onClose: EventEmitter<any> = new EventEmitter();

  closeModal() {
    this.onClose.emit();
  }
}
