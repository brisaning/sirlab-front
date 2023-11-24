import { Injectable } from '@angular/core';
import { MatSnackBar, MatSnackBarConfig } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root',
})
export class SnackbarService {
  constructor(private snackBar: MatSnackBar) {}

  open(message: string, action: string = '', panelClass: string | string[] = ''): void {
    const config: MatSnackBarConfig = {
      verticalPosition: 'top',
      horizontalPosition: 'center',
      duration: 3000,
      panelClass: panelClass,
    };

    this.snackBar.open(message, action, config);
  }
}
