export interface ApiResponse{
  isSuccess: boolean | null;
  messages: string | null;
  result: {
  };
}


export interface evaluacionConformidadRequest {
  idSolicitud: number;
  tipoSolicitud?: string;
  razonsocial?: string;
  nit: number;
  direccion: string;
  departamento: number;
  ciudad: number;
  telefono:telefono[];
  email: email[];
  date: Date;
  paso: number; // 1, 2 o 3
  paasoDescripcion: string;
  updateDate: Date;
}

export interface email {
  email: string
}

export interface telefono {
  telefono: string
}

export interface dataSede {
  idSolicitud: number;
  sedes: dataSedeItem[];
}

export interface dataSedeItem {
  laboratorio: string;
  direccion: string;
  departamento: number;
  ciudad: number;
  telefono: telefono[];
  email: email[];
}

export interface file {
  id:number
  name:string;
  base64: string;
}

export interface identificacionOrganismo {
  idSolicitud: number;
  rut?: file;
  camaradecmercio?: file;
  matriculaMercantil: file;
}

export interface representanteLegal {
  idSolicitud:number;
  docIdentificacionTitular: file;
  identidadSuplenteApoderando: file;
  DocCertificadoNombramiento: file
}

export interface conflictosInteres { //
  idSolicitud: number;
  hautilizadoservcioscnsultoria: boolean;
  harealizadoauditoriaexterna: boolean;
  dataAuditoria?: dataAuditoriaConsultoria[];
  dataConsultoria?: dataAuditoriaConsultoria[];
}

export interface dataAuditoriaConsultoria {
  representantelegal?: string;
  tipodepersona?: number;
  asesorConsultor?: string;
  fechaInformeFinal?: Date;
  representanteLegal?: string;
}

export interface ActiveMatrizllena {
  idSolicitud:number;
  matrices : MatrizllenaItem;
}

export interface MatrizllenaItem {
  idMatriz: number;
  idComponente: number;
  idActividad: number;
  idGrupo: number;
  idVariable: number;
  idTecnica: number;
  idMetodo: number;
}

export interface talentoHumano {
  idSolicitud: number;
  persons: person[]
}

export interface person {
  idUsuario: string;
  nombre: string;
  idCargo: string;
  cargo: string;
  fechaAUTORIZACIÓN: Date
}

export interface firmaYenvio {
  idSolicitud: number;
  responsable:string;
  cargo: string
  DocumentoSolicitud: file
}

