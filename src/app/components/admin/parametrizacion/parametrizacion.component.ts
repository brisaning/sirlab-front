import { ChangeDetectorRef, Component, ElementRef, ViewChild } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { SalarioMinimo, TerminosCondiciones } from "src/app/services/admin/parametrizacion/parametrizacion.model";
import { ParametrizacionService } from 'src/app/services/admin/parametrizacion/parametrizacion.service';
@Component({
  selector: 'app-permissions',
  templateUrl: './parametrizacion.component.html',
  styleUrls: ['./parametrizacion.component.scss'],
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
      isValid: [false]
    });
  }

  async ngOnInit() {
    this.loadTerminosCondiciones();
    this.loadSalarioMinimo();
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
      if (response.length === 0) return;
  
      this.salarioMinimoData = response;
      this.availableYears = response.map((item: SalarioMinimo) => item.año).sort((a, b) => a - b);
      this.lastVigenteYear = response.find((item: SalarioMinimo) => item.vigente)?.año || this.availableYears[this.availableYears.length - 1];
  
      this.newYear = this.lastVigenteYear + 1;
      
      // Verificar si el año ya existe antes de agregarlo
      if (!this.availableYears.includes(this.newYear)) {
        this.availableYears.push(this.newYear);
        this.salarioMinimoData.push({ id: 0, año: this.newYear, salarioMinimo: 0, vigente: true });
        this.availableYears.sort((a, b) => a - b);
      }
  
      this.configForm.patchValue({ year: this.lastVigenteYear });
      this.onYearChange();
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
    setTimeout(() => {
      this.wageErrorMessage = '';
    }, 3000);
    setTimeout(() => {
      this.successMessage = '';
    }, 3000);

    const selectedYear: number = this.configForm.get('year')?.value;
    const wageStr: string = this.configForm.get('minimumWage')?.value;
    const wage: number = parseFloat(wageStr.replace(/\D/g, ''));
  
    const previousYear: SalarioMinimo | undefined = this.salarioMinimoData.find(item => item.año === selectedYear - 1);
    const minAllowedWage: number = previousYear ? previousYear.salarioMinimo : 0;
  
    if (selectedYear === this.newYear && wage < minAllowedWage) {
      this.wageErrorMessage = `El salario mínimo no puede ser menor a ${this.formatToCurrency(minAllowedWage)}.`;
      return;
    }
  
    const existingRecord: SalarioMinimo | undefined = this.salarioMinimoData.find(item => item.año === selectedYear);
    const data: SalarioMinimo = {
      id: existingRecord ? existingRecord.id : 0,
      salarioMinimo: wage,
      vigente: selectedYear === this.newYear,
      año: selectedYear
    };
  
    this.parametrizacionService.saveSalarioMinimo(data).subscribe(response => {
      if (response.isSuccess) {
        this.successMessage = `Salario mínimo para el año ${selectedYear} guardado correctamente.`;
        this.loadSalarioMinimo();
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
    const yearData = this.salarioMinimoData.find(item => item.año === selectedYear);
  
    if (yearData) {
      this.configForm.patchValue({
        minimumWage: this.formatToCurrency(yearData.salarioMinimo),
        isValid: selectedYear === this.newYear
      });
  
      if (selectedYear === this.newYear) {
        this.configForm.get('minimumWage')?.enable();
        this.configForm.get('isValid')?.enable();
      } else {
        this.configForm.get('minimumWage')?.disable();
        this.configForm.get('isValid')?.disable();
      }
    } else {
      this.configForm.patchValue({
        minimumWage: '',
        isValid: false
      });
  
      this.configForm.get('minimumWage')?.disable();
      this.configForm.get('isValid')?.disable();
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
    return Number(this.configForm.get('year')?.value) === this.newYear;
  }  
}