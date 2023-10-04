import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../../services/auth/auth.service';
import { UserCredentials } from '../../../core/models/auth.model';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { requestLoginForm } from '../../../core/models/auth.model'; // Importa la interfaz del modelo

@Component({
  selector: 'general-table',
  templateUrl: './general-table.component.html',
  styleUrls: ['./general-table.component.scss']
})
export class GeneralTable {
  @Input() nombreTabla: string;
  @Input() encabezados: string[];
  @Input() data: any[];
}
