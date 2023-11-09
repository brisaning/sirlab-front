export interface ApiResponse {
  isSuccess: boolean;
  messages: string;
  result: {
    items: ParametroAcreditacion[];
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

export interface ShowTable {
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
