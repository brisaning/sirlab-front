import { Component, Input } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-snackbar',
  templateUrl: './snackbar.component.html',
  styleUrls: ['./snackbar.component.scss'],
})
export class SnackbarComponent {
  @Input() message: string = '';
  @Input() action: string = '';
  @Input() panelClass: string | string[] = ''; //error - success - info - warning

  constructor(private _snackBar: MatSnackBar) {}

  // Snackbar that opens with success background
  openSuccessSnackBar() {
      this._snackBar.open(this.message, this.action, {
      verticalPosition: 'top',
      horizontalPosition: 'center',
      duration: 3000,
      panelClass: this.panelClass,
    });
  }
}
