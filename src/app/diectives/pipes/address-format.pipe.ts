import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addressFormat'
})
export class AddressFormatPipe implements PipeTransform {
  transform(address: any): string {
    if (!address) {
      return '';
    }

    let formattedAddress = `${address.calle || ''} ${address.carrera || ''} ${address.transversal || ''}, ${address.numero || ''}`;


    if (address.observacion) {
      formattedAddress += `, ${address.observacion}`;
    }

    return formattedAddress.trim();
  }
}
