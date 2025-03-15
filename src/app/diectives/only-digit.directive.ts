import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[onlyDigitMask]'
})
export class OnlyDigitDirective {

  private el: HTMLInputElement;

  constructor(elementRef: ElementRef) { 
    this.el = elementRef.nativeElement;
  }

  @HostListener('input', ['$event']) 
  onInputChange(event: KeyboardEvent) {
    const initalValue = this.el.value;
    this.el.value = initalValue.replace(/[^0-9]*/g, '');
    if ( initalValue !== this.el.value) {
      event.stopPropagation();
    }
  }
}
