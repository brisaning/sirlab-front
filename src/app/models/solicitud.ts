export interface Solicitud {
    actividad: string;
    agenda: string;
    agendamiento: number;
    asignacion: number;
    cantidadParametros: number;
    datoOEC: number;
    diasAdic: number;
    diasEvaluacion: number;
    diasProrroga: number;
    documentos: number;
    documentosInternos: string;
    documentosOEC: string;
    documentosOrfeo: string;
    documentosdeOEC: number;
    estadoSolicitud: string;
    estadosNuevos: string;
    fechaEnvio: string;
    fechaLimite: string;
    idActividad: number;
    idConfiguraFlujo: number;
    idPlantilla: number;
    idRol: number;
    idRolNuevo: number;
    idSolicitud: number;
    idUsuario: number;
    idWorkFlow: number;
    idestado: number;
    idestadoNuevo: number;
    idusuarioNuevo: number;
    isSucess: boolean;
    messages: string;
    nombreOrganizacion: string;
    nroSolicitud: string;
    observaciones: string;
    orfeo: number;
    proceso: string;
    prorroga: number;
    solicitud: number;
    tipoSolicitud: string;
    usuario: string;
    usuariosReenviar: string;
    veces: number;
}

export interface Documentos {
    idDocumentosFlujo: number;
    idFlujoTrabajo: number;
    radicado: string;
    tipoDocumento: string;
    descripcion: string;
    camino: string;
    docBase64: string;
    yagrabado: number;
    hecho: number;
    fechaRadicado: Date
}