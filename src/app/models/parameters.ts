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

export interface ApiResponseSolicitudAcreditacion {
  isSuccess: boolean;
  messages: string;
  result: {
    isSuccess: boolean;
    message: string;
    cantidadRegistrada: number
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
  idTipoSolicitud: number;
  intervaloTrabajo: string;
  versionMetodo: string;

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

export interface SolicitudAcreditacion {
  idSolicitud: number;
  idOrganizacion: number;
  IdTipoSolicitud: number;
  detalle: Detalle[]
}

export interface Detalle {
  idMatrizLaboratorio: number;
  matriz: number;
  componente: number;
  grupo: number;
  actividad: number;
  variable: number;
  tecnica: number;
  metodo: number;
  versionMetodo: string;
  intervaloTrabajo: string;
  usuarioCreacion: string;
  usuarioModificacion: string
}

export interface GrupoAcreditacion {
  noContrato: number;
  fechaInicio: string;
  nombres: string;
  apellidos: string;
}

export interface Fecha {
  fecha: Date
}