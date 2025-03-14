import { ChangeDetectorRef, Component, ElementRef, ViewChild } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SalarioMinimo, TerminosCondiciones } from "src/app/services/admin/parametrizacion/parametrizacion.model";
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';
import { trigger, state, style, transition, animate } from '@angular/animations';

@Component({
  selector: 'app-permissions',
  templateUrl: './parametrizacion.component.html',
  styleUrls: ['./parametrizacion.component.scss'],
  animations: [
    trigger('fadeInOut', [
      state('void', style({ opacity: 0, transform: 'translateY(-10px)' })), 
      transition(':enter', [
        animate('150ms ease-out', style({ opacity: 1, transform: 'translateY(0)' })),
      ]),
      transition(':leave', [
        animate('150ms ease-in', style({ opacity: 0, transform: 'translateY(-10px)' }))
      ]),
    ]),
  ]
})
export class ParametrizacionComponent {
  configForm: FormGroup;
  availableYears: number[] = [];
  salarioMinimoData: SalarioMinimo[] = [];
  lastVigenteYear: number = 0;
  successMessage: string = '';
  inputWidth: number = 200;
  newYear: number = 0;
  wageErrorMessage: string = '';  
  termsSuccessMessage: string = '';
  localCache: { [year: number]: number } = {};
  isNewYearSelectedValue: boolean = false;

  @ViewChild('termsInput') termsInput!: ElementRef;

  constructor(
    private fb: FormBuilder, 
    private parametrizacionService: ParametrizacionService,
    private cdr: ChangeDetectorRef
  ) {
    this.configForm = this.fb.group({
      termsUrl: ['', [Validators.required, Validators.pattern('https?://.*')]],
      year: ['', Validators.required],
      minimumWage: ['', [Validators.required, Validators.min(0)]],
      isValid: [false],
      perContra: ['', Validators.required]
    });
  }

  async ngOnInit() {
    this.loadTerminosCondiciones();
    this.loadSalarioMinimo();
    this.loadPeriodicidadContrasena();
  }

  ngAfterViewInit() {
    this.adjustInputWidth();
  }

  loadTerminosCondiciones() {
    this.parametrizacionService.getTerminosCondiciones().subscribe(response => {
      if (response?.url) {
        this.configForm.get('termsUrl')?.setValue(response.url);
      }
    });
  }
  
  loadSalarioMinimo() {
    this.parametrizacionService.getSalariosMinimos().subscribe((response: SalarioMinimo[]) => {
        if (response.length === 0) {
            this.availableYears = [];
            this.salarioMinimoData = [];
  
            this.newYear = new Date().getFullYear();
            this.availableYears.push(this.newYear);
            this.salarioMinimoData.push({ id: 0, anio: this.newYear, salarioMinimo: 0, vigente: true });
  
            this.configForm.patchValue({
                year: this.newYear,
                minimumWage: this.formatToCurrency(0),
                isValid: true
            });
  
            this.isNewYearSelectedValue = true;
            return;
        }
  
        this.salarioMinimoData = response;
  
        const vigenteItem = response.find(item => item.vigente);
        this.lastVigenteYear = vigenteItem?.anio || Math.max(...this.availableYears);
  
        this.availableYears = response.map((item: SalarioMinimo) => item.anio).sort((a, b) => a - b);
  
        const currentYear = new Date().getFullYear();
  
        if (currentYear > this.lastVigenteYear && !this.availableYears.includes(currentYear)) {
            this.newYear = currentYear;
            this.availableYears.push(this.newYear);
            this.salarioMinimoData.push({ id: 0, anio: this.newYear, salarioMinimo: 0, vigente: true });
            this.availableYears.sort((a, b) => a - b);
        }
  
        this.availableYears = [...new Set(this.availableYears)];
  
        if (vigenteItem) {
            this.configForm.patchValue({
                year: vigenteItem.anio,
                minimumWage: this.formatToCurrency(vigenteItem.salarioMinimo),
                isValid: vigenteItem.vigente
            });
  
            this.isNewYearSelectedValue = true;
        } else {
            this.configForm.patchValue({
                year: this.newYear,
                minimumWage: this.formatToCurrency(0),
                isValid: true
            });
  
            this.isNewYearSelectedValue = true;
        }
  
        this.onYearChange();
    });
  }

  loadPeriodicidadContrasena() {
    this.parametrizacionService.getPeriodicidadContrasena().subscribe(response => {
      if (response?.periodicidad) {
        this.configForm.get('PeriodicidadContrasena')?.setValue(response.periodicidad);
      }
    });
  }


  saveTerms() {
    if (this.configForm.get('termsUrl')?.valid) {
      const newUrl = this.configForm.get('termsUrl')?.value;
      const data: TerminosCondiciones = { url: newUrl };
  
      this.parametrizacionService.saveTerminosCondiciones(data).subscribe(() => {
        this.termsSuccessMessage = 'Términos y condiciones guardados correctamente.';
        this.configForm.patchValue({ termsUrl: newUrl });
  
        setTimeout(() => {
          this.termsSuccessMessage = '';
        }, 3000); 
      });
    }
  }  

  saveWage() {
    setTimeout(() => { this.wageErrorMessage = ''; }, 3000);
    setTimeout(() => { this.successMessage = ''; }, 3000);
  
    const selectedYear: number = this.configForm.get('year')?.value;
    const wageStr: string = this.configForm.get('minimumWage')?.value;
    const wage: number = parseFloat(wageStr.replace(/\D/g, ''));
  
    if (wage === 0) {
        this.wageErrorMessage = "El salario mínimo no puede ser 0.";
        return;
    }
  
    const previousYearRecord = this.salarioMinimoData.find(item => item.anio === selectedYear - 1);
    const previousWage = previousYearRecord ? previousYearRecord.salarioMinimo : 0;
  
    if (wage < previousWage) {
        this.wageErrorMessage = `El salario mínimo no puede ser menor al del año ${selectedYear - 1} (${this.formatToCurrency(previousWage)}).`;
        return;
    }
  
    this.localCache[selectedYear] = wage;
  
    const existingRecord: SalarioMinimo | undefined = this.salarioMinimoData.find(item => item.anio === selectedYear);
    const isNew = !existingRecord;
  
    const data: SalarioMinimo = {
        id: isNew ? 0 : existingRecord!.id,
        salarioMinimo: wage,
        vigente: true,
        anio: selectedYear
    };
  
    this.parametrizacionService.saveSalarioMinimo(data).subscribe(response => {
        if (response.isSuccess) {
            this.successMessage = `Salario mínimo para el año ${selectedYear} guardado correctamente.`;
  
            this.lastVigenteYear = selectedYear;
  
            const updatedSalario = this.salarioMinimoData.find(item => item.anio === selectedYear);
            if (updatedSalario) {
                updatedSalario.salarioMinimo = wage;
                updatedSalario.vigente = true;
            } else {
                this.salarioMinimoData.push(data);
            }
  
            this.isNewYearSelectedValue = true; 
            this.configForm.get('minimumWage')?.enable();
            this.configForm.get('isValid')?.enable();
  
        } else {
            this.wageErrorMessage = `Hubo un error al guardar el salario mínimo.`;
        }
    });
  }  

  openTermsPage(event: MouseEvent): void {
    if (event.ctrlKey) {
      const url = this.configForm.get('termsUrl')?.value;
      if (url) {
        window.open(url, '_blank');
      }
    }
  }

  adjustInputWidth(): void {
    setTimeout(() => {
      if (this.termsInput) {
        const text = this.configForm.get('termsUrl')?.value || "";
        const fontSize = 16;
        this.inputWidth = Math.max(200, text.length * fontSize * 0.6);
      }
    }, 0);
  }

  onYearChange() {
    const selectedYear = Number(this.configForm.get('year')?.value);
    const yearData = this.salarioMinimoData.find(item => item.anio === selectedYear);
  
    this.isNewYearSelectedValue = selectedYear === this.newYear || selectedYear === this.lastVigenteYear;
  
    if (yearData) {
      this.configForm.patchValue({
        minimumWage: this.formatToCurrency(this.localCache[selectedYear] ?? yearData.salarioMinimo),
        isValid: yearData.vigente
      });
  
      if (this.isNewYearSelectedValue) {
        this.configForm.get('minimumWage')?.enable();
        this.configForm.get('isValid')?.enable();
      } else {
        this.configForm.get('minimumWage')?.disable();
        this.configForm.get('isValid')?.disable();
      }
    }
  
    this.cdr.detectChanges();
  }  

  formatToCurrency(value: number): string {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      minimumFractionDigits: 0
    }).format(value);
  }  

  onMinimumWageInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    let inputValue: string = inputElement.value.replace(/\D/g, '');  

    if (inputValue === '0') inputValue = '';  

    this.configForm.patchValue({
      minimumWage: this.formatToCurrency(Number(inputValue))
    });
  }  

  isNewYearSelected(): boolean {
    return this.isNewYearSelectedValue;
  } 
}