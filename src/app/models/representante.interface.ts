export interface Representante {
    idRepresentante: number;
    nombreCompleto: string;
    idTipoRepresentante: number;
    numeroDocumento: number;
    idDepartamentoExpedicion: number;
    idMunicipioExpedicion: number;
    idDepartamentoResidencia: number;
    idMunicipioResidencia: number;
    idOrganizacion: number;
    emails: Email[];
    usuarioCreacion: string;
}

export interface Email {
    descripcionEmail: string;
}
