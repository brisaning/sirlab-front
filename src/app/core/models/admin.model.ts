export interface responseRoles {
  isSuccess: boolean | null;
  messages: string | null;
  result: responseRolesResult[];
}

export interface responseRolesResult {
  idRol: number;
  descripcion: string;
  messages: string;
  isSuccess: boolean;
  detalle?: string;
  activate?: number;
  desOpcion?: string | '';
  desAcceso?: string | '';
  idAcceso?: number;
  idOpcion?: number;
}

export interface showtabletRoles {
  descripcion: string;
  id: number;
  selected?: boolean;
  detalle?: string;
  activate?: number;
}

export interface responseHttp {
  isSuccess: boolean | null;
  messages: string | null;
  result: any[];
}

export interface responsegetAllUser {
  isSuccess: boolean | null;
  messages: string | null;
  result: responseUserResult[];
}

export interface responseUserResult {
  accessFailedCount: number;
  apellidos: string;
  autorizoCorreo: number;
  autorizoTratamiento: number;
  concurrencyStamp: string;
  contraseña: string;
  correoElectronico: string;
  descEstado: string;
  email: string;
  emailConfirmed: boolean;
  estado: number;
  fechaRegistro: Date;
  id: string;
  idCiudad: number;
  idOrganizacion: number;
  idTipoDocumento: number;
  idUsuario: number;
  imagen: string;
  isSuccess: boolean;
  lockoutEnabled: boolean;
  lockoutEnd: string;
  messages: string;
  nombres: string;
  normalizedEmail: boolean;
  normalizedUserName: boolean;
  numeroDocumento: number;
  passwordHash: boolean;
  phoneNumber: number;
  phoneNumberConfirmed: boolean;
  securityStamp: string;
  twoFactorEnabled: boolean;
  userName: string;
  validado: string;
}

export interface showTableUsers {
  nombres: string;
  apellidos: string;
  correoElectronico: string;
  fechaRegistro: Date;
  idCiudad: number;
  idOrganizacion: number;
  numeroDocumento: number;
  phoneNumber: number;
  userName: string;
  idUsuario: number;
  activate?: number;
}

export interface module {
  descripcion: string;
  idOpciones: number;
  isSuccess: boolean;
  messages: string;
}
