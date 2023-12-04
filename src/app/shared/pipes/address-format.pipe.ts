import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'addressFormat'
})
export class AddressFormatPipe implements PipeTransform {
  transform(address: any): string {
    // Verifica si la dirección tiene información
    if (!address) {
      return '';
    }

    // Formatea la dirección según tus necesidades
    let formattedAddress = `${address.calle || ''} ${address.carrera || ''} ${address.transversal || ''}, ${address.numero || ''}`;

    // Agrega la observación adicional si está presente
    if (address.observacion) {
      formattedAddress += `, ${address.observacion}`;
    }

    return formattedAddress.trim();
  }
}
