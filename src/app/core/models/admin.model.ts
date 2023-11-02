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
}

export interface showtabletRoles {
  descripcion: string; id: number
}

