import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[onlyText]'
})
export class TextOnlyDirective {

  constructor() { }

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const regex = new RegExp(/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/);
    const char = event.key;
    if (!regex.test(char)) {
      event.preventDefault();
    }
  }

}
