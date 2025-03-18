import { Directive, HostListener } from '@angular/core';

@Directive({
  selector: '[onlyDigits]'
})
export class OnlyDigitsDirective {

  constructor() { }

  @HostListener('keypress', ['$event'])
  onKeyPress(event: KeyboardEvent) {
    const regex = new RegExp(/^[0-9]+$/);
    const char = event.key;
    if (!regex.test(char)) {
      event.preventDefault();
    }
  }
}
