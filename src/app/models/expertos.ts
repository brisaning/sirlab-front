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
  apellido: string;
  direccion: string;
  telefono: string;
  idcargo: number;
  activo: number;
  contrato: string;
  fContrato: string;
}

export interface Variables {
  idExpertoVariables: number;
  idExperto: number;
  idvariable: number;
  variable: string;
  idMatriz: number;
  activo: boolean;
  usuarioCreacion: string;
  usuarioModificacion: string;
  fechaCreacion: string;
  fechaModificacion: Date
}

export interface Estudios {
  idExpertoEstudios: number;
  idExperto: number;
  titulo: string;
  año: number;
  caminoPdf: string;
}

export interface Matriz {
  idMatriz: number;
  descripcion: string;
  acreditacionAutorizacion: number;
  fechaCreacion: string;
  usuarioCreacion: string;
  usuarioModificacion: string;
  fechaModificacion: string;
}