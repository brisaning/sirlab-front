export interface ApiResponseExpertos {
  isSuccess: boolean;
  messages: string;
  result: {
    items: Expertos[];
  };
}

export interface Expertos {
  idExpertos: number;
  nombre: string;
  direccion: string;
  telefono: string;
  idcargo: number;
  activo: number;
  contrato: string;
  fContrato: string;
}