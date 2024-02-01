import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, catchError, map, of, throwError } from 'rxjs';
import { ApiResponseAcreditacion } from 'src/app/models/parameters';
import { environment } from 'src/app/environment/environment';
import { responseRegister } from 'src/app/core/models/auth.model';
@Injectable({
  providedIn: 'root',
})
export class ParametersService {
  private apiUrl = environment.urlBaseAdmin;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  constructor(private http: HttpClient) { }

  getAllParametros() {
    return this.http
      .get<ApiResponseAcreditacion>(`${this.apiUrl}Parametros/GetParametrosDetallado`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }


  getMatrizLaboratorioSolicitud(id: string) {
    return this.http
      .get<ApiResponseAcreditacion>(`${this.apiUrl}Parametros/GetMatrizLaboratorioSolicitud?IdSolicitud=${id}`)
      .pipe(
        map((dataResult) => {
          return dataResult;
        })
      );
  }

  getAllMatriz(idParametro: number) {
    return this.http.get<ApiResponseAcreditacion>(`${this.apiUrl}Matriz/GetAllMatriz?acreditacionAutorizacion=${idParametro}`).pipe(
      map((dataResult) => {
        return dataResult;
      })
    );
  }

  getAllArrays(idParametro: number) {
    return this.http.get<any>(`${this.apiUrl}Matriz/GetAllMatriz?acreditacionAutorizacion=${idParametro}`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  GetAllTarifas() {
    return this.http.get<any>(`${this.apiUrl}Parametros/GetAllTarifas`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  GeAllparametrosDias() {
    return this.http.get<any>(`${this.apiUrl}Parametros/GeAllparametrosDias`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getComponentesPorMatriz(idParametro: number, idMatriz: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}MatrizComponente/GetComponentesPorMatriz?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getActividadPorMatrizComponente(idParametro: number, idMatriz: any, idComponente: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Actividad/GetActividadPorMatrizComponente?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getClaseEquipoPorMatrizComponente(idParametro: number, idMatriz: any, idComponente: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Actividad/GetMatrizClaseEquipoPorMatrizComponente?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  GetParametrosAllDetallado() {
    return this.http
      .get<any>(
        `${this.apiUrl}Parametros/GetParametrosDetallado?Paginas=1&Registros=1000`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result.items;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getGrupoPorActividadMatrizComponente(idParametro: number, idMatriz: any, idComponente: any, idActividad: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Grupo/GetGrupoPorActividad?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}&IdActividad=${idActividad}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getVariablePorGrupo(idParametro: number, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Variable/GetVariablePorGrupo?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}&IdActividad=${idActividad}&IdGrupo=${idGrupo}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getTecnicaPorVariable(idParametro: number, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Tecnica/GetTecnicaPorVariable?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}&IdActividad=${idActividad}&IdGrupo=${idGrupo}&IdVariable=${idVariable}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getMetodoPorTecnica(idParametro: number, idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any, idTecnica: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Metodo/GetMetodoPorTecnica?acreditacionAutorizacion=${idParametro}&IdMatriz=${idMatriz}&IdComponente=${idComponente}&IdActividad=${idActividad}&IdGrupo=${idGrupo}&IdVariable=${idVariable}&IdTecnica=${idTecnica}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getParametrosByCriterio(idMatriz: any, idComponente: any, idActividad: any, idGrupo: any, idVariable: any, idTecnica: any, idMetodo: any) {
    return this.http
      .get<any>(
        `${this.apiUrl}Parametros/GetParametrosByCriterio?IdMatriz=${idMatriz}&IdComponente=${idComponente}&IdActividad=${idActividad}&IdGrupo=${idGrupo}&IdVariable=${idVariable}&IdTecnica=${idTecnica}&IdMetodo=${idMetodo}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getAllVariable() {
    return this.http.get<any>(`${this.apiUrl}Variable/GetAllVariable`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllActividad() {
    return this.http.get<any>(`${this.apiUrl}Actividad/GetAllActividad`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllClaseEquipo() {
    return this.http.get<any>(`${this.apiUrl}ClaseEquipo/GetAllClaseEquipo`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllMetodo() {
    return this.http.get<any>(`${this.apiUrl}Metodo/GetAllMetodo`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllGrupo() {
    return this.http.get<any>(`${this.apiUrl}Grupo/GetAllGrupo`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  getAllExpertos() {
    return this.http.get<any>(`${this.apiUrl}Parametros/getAllExpertos`).pipe(
      map((result) => {
        if (result.isSuccess) {
          return result.result;
        } else {
          console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
          return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
        }
      }),
      catchError((error) => {
        console.error(error); // Manejo de errores en la solicitud HTTP
        return of(undefined); // Otra forma de devolver undefined en caso de error
      })
    );
  }

  activaInactivaExperto(idExperto: number, valor: number) {
    return this.http
      .get<any>(
        `${this.apiUrl}Parametros/ActivaInactivaExperto/${idExperto}/${valor}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  getAllExpertoVariableEstudioById(idExperto: number) {
    return this.http
      .get<any>(
        `${this.apiUrl}Parametros/GetAllExpertoVariableEstudioById/${idExperto}`
      )
      .pipe(
        map((result) => {
          if (result.isSuccess) {
            return result.result;
          } else {
            console.error(result.messages); // Puedes imprimir el mensaje de error si lo deseas
            return undefined; // O devuelve un arreglo vacío ([]); elige la opción que prefieras
          }
        }),
        catchError((error) => {
          console.error(error); // Manejo de errores en la solicitud HTTP
          return of(undefined); // Otra forma de devolver undefined en caso de error
        })
      );
  }

  DeleteMatrizllena(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Matriz/DeleteMatrizllena`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  ActiveMatrizllena(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Matriz/ActiveMatrizllena`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  insertMatriz(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Matriz/InsertMatriz`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertComponente(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Componente/InsertComponente`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditComponente(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Componente/EditComponente`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertActividad(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Actividad/InsertActividad`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertClaseEquipo(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}ClaseEquipo/InsertClaseEquipo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditActividad(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Actividad/EditActividad`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditClaseEquipo(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}ClaseEquipo/EditClaseEquipo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertGrupo(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Grupo/InsertGrupo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditGrupo(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Grupo/EditGrupo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertVariable(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Variable/InsertVariable`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditVariable(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Variable/EditVariable`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertTecnica(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Tecnica/InsertTecnica`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response) {
          console.log('Respuesta de la API:', response);
          return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditTecnica(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Tecnica/EditTecnica`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  InsertMetodo(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Metodo/InsertMetodo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditMetodo(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Metodo/EditMetodo`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditTarifa(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Parametros/EditTarifaById`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  EditParametrosDias(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Parametros/EditParametroDia`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }
      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  insertComponentesPorMatriz(data: any) {
    return this.http.post<responseRegister>(`${this.apiUrl}Matriz/ComponentesPorMatriz`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }

  editMatriz(data: any) {
    return this.http.put<responseRegister>(`${this.apiUrl}Matriz/EditMatriz/`, JSON.stringify(data), this.httpOptions).pipe(
      map((response) => {
        if (response.isSuccess) {
          console.log('Respuesta de la API:', response);
          return response.result; // Devuelve la respuesta exitosa
        } else {
          return of(false);
        }

      }),
      catchError((error) => {
        console.error('Error en la solicitud:', error);
        // Puedes manejar el error aquí si es necesario
        return of(false); // Devuelve false en caso de error en lugar de lanzar una excepción
      })
    );
  }
}


/*
Estos son los métodos:
Matriz =>GetAllMatriz {}
Componente =>GetComponentesPorMatriz {}
Actividad => GetActividadPorMatrizComponente {}
Grupo => GetGrupoPorActividad {}
Metodo => GetMetodoPorTecnica {}
tecnica => GetTecnicaPorVariable {}
variable => GetVariablePorGrupo {}



Solo para AUtorizacion

-Actividades tiene 2 tablas: revisar

-parametros-tipofuentemovil {
  acreditacionAutorizacion
  idMatriz
  idComponente
  isActividad
}

-en metodos desde autorizacion solo tiene  {
  acreditacionAutorizacion
  idMatriz
  idComponente
  isActividad
  idFuenteMovil
}



*/
