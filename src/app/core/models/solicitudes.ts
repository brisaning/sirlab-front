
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




/*
-----------Registrar Identificación organismo de evaluación de la conformidad
post:  registerSolicitud

data {
   tipoSolicitud?: string; //autorizacion o acreditacion
  razonsocial?: string;
  laboratorio: string;
  nit: number;
  direccion: string;
  departamento: number;
  ciudad: number;
  telefono:[
    {tlefono: 1234},
    {tlefono: 3455}
  ];
  email: email[
    {email: uehu@fji},
    {email: ijeijie@ojvo}
  ];
  paso: 1; // 1, 2 o 3
  date: Date;
  updateDate: Date;
   sedes?: {
      laboratorio: string;
  direccion: string;
  departamento: number;
  ciudad: number;
  telefono: telefono[];
  email: email[];
   };
  file?: file[
    {
      id:number
  name:string;
  base64: string;
    }
  ];
}

e el paso 2
con el id de la solicitud
registrar sede :

post register_sede  :
{
  idSolicitud: number;
  sede: [
    {
       laboratorio: string;
        direccion: string;
      departamento: number;
      ciudad: number;
      telefono: telefono[];
      email: email[];
    }
  ]
}

post register_files;


*/
