import { TemplateRef } from "@angular/core"

export interface DialogModel {
  title:string,
  content: string
}

export interface DialogTemplateData {
  template:TemplateRef<any>;
  context?: any; // 👈 Agrega esta línea
}
