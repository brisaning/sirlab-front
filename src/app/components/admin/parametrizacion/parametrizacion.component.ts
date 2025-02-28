import { Component } from "@angular/core";
import { FormGroup, FormBuilder, Validators } from '@angular/forms';


@Component({
  selector: 'app-permissions',
  templateUrl: './parametrizacion.component.html',
  styleUrls: ['./parametrizacion.component.scss'],
})
export class ParametrizacionComponent {
    configForm: FormGroup;
  availableYears: number[] = [];
  successMessage: string = '';
  yearExistsError: boolean = false;
  
  constructor(private fb: FormBuilder) {
    this.configForm = this.fb.group({
      termsUrl: ['', [Validators.required, Validators.pattern('https?://.*')]],
      year: [new Date().getFullYear(), Validators.required],
      minimumWage: ['', [Validators.required, Validators.min(0)]],
      isValid: [false],
      newYear: ['', [Validators.required, Validators.min(2019)]],
      newYearWage: ['', [Validators.required, Validators.min(0)]],
      newYearIsValid: [false]
    });
    
    this.generateYearOptions();
  }
  
  ngOnInit() {
    // Initialize with current year selected
    const currentYear = new Date().getFullYear();
    this.configForm.get('year')?.setValue(currentYear);
  }
  
  generateYearOptions() {
    const currentYear = new Date().getFullYear();
    const nextYear = currentYear + 1;
    
    // Generate years from 2019 to next year
    for (let year = 2019; year <= nextYear; year++) {
      this.availableYears.push(year);
    }
  }
  
  saveTerms() {
    if (this.configForm.get('termsUrl')?.valid) {
      this.successMessage = `Términos y condiciones guardados: ${this.configForm.get('termsUrl')?.value}`;
      console.log('Terms URL saved:', this.configForm.get('termsUrl')?.value);
      // Here you would typically send this to your backend
    }
  }
  
  saveWage() {
    if (this.configForm.get('minimumWage')?.valid) {
      const year = this.configForm.get('year')?.value;
      const wage = this.configForm.get('minimumWage')?.value;
      const isValid = this.configForm.get('isValid')?.value;
      
      this.successMessage = `Salario mínimo para el año ${year} guardado: ${wage} (Vigente: ${isValid ? 'Sí' : 'No'})`;
      console.log('Wage data saved:', {
        year,
        wage,
        isValid
      });
      // Here you would typically send this to your backend
    }
  }
  
  canAddNewYear(): boolean {
    return !!this.configForm.get('newYear')?.valid && !!this.configForm.get('newYearWage')?.valid;
  }  
  
  addNewYear() {
    if (this.canAddNewYear()) {
      const newYear = parseInt(this.configForm.get('newYear')?.value);
      const newWage = this.configForm.get('newYearWage')?.value;
      const isValid = this.configForm.get('newYearIsValid')?.value;
      
      // Check if year already exists
      if (this.availableYears.includes(newYear)) {
        this.yearExistsError = true;
        return;
      }
      
      this.yearExistsError = false;
      
      // Add the new year to the list
      this.availableYears.push(newYear);
      // Sort the years
      this.availableYears.sort((a, b) => a - b);
      
      this.successMessage = `Nuevo año ${newYear} agregado con salario mínimo: ${newWage} (Vigente: ${isValid ? 'Sí' : 'No'})`;
      console.log('New year added:', {
        year: newYear,
        wage: newWage,
        isValid
      });
      
      // Reset the new year form fields
      this.configForm.patchValue({
        newYear: '',
        newYearWage: '',
        newYearIsValid: false
      });
      
      // Here you would typically send this to your backend
    }
  }
}