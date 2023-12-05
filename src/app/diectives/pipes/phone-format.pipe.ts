import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneFormat'
})
export class PhoneFormatPipe implements PipeTransform {
  transform(phone: any): string {
    if (!phone) {
      return '';
    }

    let formattedPhone = `${phone.number || ''} ${phone.exitosa || ''}`;

    return formattedPhone.trim();
  }
}
