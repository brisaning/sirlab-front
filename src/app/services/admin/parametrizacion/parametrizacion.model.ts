export interface TerminosCondiciones {
  idParametro?: number;
  url: string;
}

export interface SalarioMinimo {
  anio: number;
  id: number;
  salarioMinimo: number;
  vigente: boolean;
}

export interface PeriodicidadContrasena {
  periodicidad: number;
}

export interface ParametroGeneralBackend {
  idParametro: number;
  clase: string;
  tipo: string;
  periodo: string;
  valor: string;
  vigente: boolean;
  activo: boolean;
}

export interface ResponseModel<T> {
  isSuccess: boolean;
  messages: string;
  result: T;
}
