export interface Actividad {
    idActividad: number;
    idMatriz: number;
    idComponent: number;
    descripcion: string;
    usuarioCreacion?: string;
    usuarioModificacion?: string;
    fechaCreacion?: Date;
    fechaModificacion?: Date;
    actividadSeleccionada: boolean;
}

export interface Telefono {
    numeroTelefono?: string;
    ext?: string;
}

export interface Organizacion {
    idOrganizacion: number;
    idTipoOrganizacion: number;
    idUsuario: number;
    nombreTipoOrganizacion: string;
    razonSocial: string;
    nit: string;
    idCiudad: number;
    nombreCiudad: string;
    idDepto: number;
    nombreDepto: string;
    direccion: string;
    direccionAtr1: string;
    direccionAtr2: string;
    direccionAtr3: string;
    direccionAtr4: string;
    direccionAtr5: string;
    direccionAtr6: string;
    direccionAtr7: string;
    direccionAtr8: string;
    direccionAtr9: string;
    actividades: Actividad[];
    telefonos: Telefono[];
    emails: string[];
    sedes: SedeOrganizacion[];
    
}

export interface SedeOrganizacion {
    idSede: number;
    laboratorio: string;
    idCiudad: number;
    nombreCiudad: string;
    idDepto: number;
    nombreDepto: string;
    direccion: string;
    direccionAtr1: string;
    direccionAtr2: string;
    direccionAtr3: string;
    direccionAtr4: string;
    direccionAtr5: string;
    direccionAtr6: string;
    direccionAtr7: string;
    direccionAtr8: string;
    direccionAtr9: string;
    telefono: string;
    email: string;
}

export interface SedesOrganizacion {
    idOrganizacion: number;
    idUsuario: number;
    sedes: SedeOrganizacion[];
}

export interface SoporteOrganizacion {
    idOrganizacion: number;
    soporte: Number;
    idUsuario: number;
    tipoArchivo: string;
    nombreArchivo: string;
    name: string;
    extension: string;
    base64: string;
}

export interface SoportesOrganizacion {
    idOrganizacion: number;
    idUsuario: number;
    soportes: SoporteOrganizacion[];
}