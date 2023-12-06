export interface ApiResponseAcreditacion {
  isSuccess: boolean;
  messages: string;
  result: {
    items: ParametroAcreditacion[];
  };
}

export interface ApiResponseAutorizacion {
  isSuccess: boolean;
  messages: string;
  result: {
    idtipoOrganizacion: number;
    tipoLugar: null;
    equipos: Equipos[];
    actividades: Actividades[];
  };
}

export interface ParametroAcreditacion {
  idParametrosAcreditacion: number;
  idMatriz: number;
  matrizDescripcion: string;
  idComponente: number;
  componenteDescripcion: string;
  idActividad: number;
  actividadDescripcion: string;
  idGrupo: number;
  grupoDescripcion: string;
  idVariable: number;
  variableDescripcion: string;
  idTecnica: number;
  tecnicaDescripcion: string;
  idMetodo: number;
  metodoDescripcion: string;
}

export interface Equipos {
  idParametrosAutorizacion: number;
  idMatriz: number;
  matriz: string;
  idComponente: number;
  componente: string;
  idTipoFuente: number;
  tipoFuente: string;
  idClaseEquipo: number;
  claseEquipo: string;
  idMetodo: number;
  metodo: string;
  cantidad: number
}

export interface Actividades {
  idParametrosAutorizacion: number;
  idMatriz: number;
  matriz: string;
  idComponente: number;
  componente: string;
  idActividad: number;
  actividad: string;
  idTipoOrganización: null
}
