import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-file-input',
  templateUrl: './file-input.component.html',
  styleUrls: ['./file-input.component.scss']
})
export class FileInputComponent {
  @Input() acceptedFileType = ''; // Puedes establecer el tipo de archivo aceptado, por ejemplo, 'application/pdf'
  @Output() fileChanged = new EventEmitter<string | 'archivonovalido'>();

  selectedFileName: string | undefined;

  archivoValido = true;

  onFileChange(event: any) {
    const file = event.target.files?.[0];
    const inputFile = event.target as HTMLInputElement;

    if (inputFile.files && inputFile.files.length > 0) {
      // Obtener el nombre del archivo
      this.selectedFileName = inputFile.files[0].name;
    } else {
      this.selectedFileName = undefined;
    }

    if (file && this.isFileOfTypeAccepted(file)) {
      this.convertToBase64(file);
      this.archivoValido = true;
    } else {
      // Manejar el error o proporcionar retroalimentación al usuario si el tipo de archivo no es el esperado
      console.error('Tipo de archivo no válido');
      this.archivoValido = false;
      this.fileChanged.emit('archivonovalido');
    }
  }

  private isFileOfTypeAccepted(file: File): boolean {
    //console.log(this.acceptedFileType, file);

    if (this.acceptedFileType == 'application/pdf' && file.name.includes(".pdf")) {
      return true;
    }

    if (!this.acceptedFileType) {
      return true; // Acepta cualquier tipo de archivo si no se especifica uno
    }

    const acceptedFileTypes = this.acceptedFileType.split(',');
    const fileType = file.type;

    if (!this.archivoValido) {
      return false;
    }

    return acceptedFileTypes.includes(fileType);
  }

  private convertToBase64(file: File) {
    const reader = new FileReader();
    reader.onload = () => {
      let base64String = reader.result as string;

      base64String = base64String.replace(/^data:[^;]+;base64,/, '');

      this.fileChanged.emit(base64String);
    };
    reader.readAsDataURL(file);
  }
}
