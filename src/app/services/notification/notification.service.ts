import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Notification, NotificationResponse } from 'src/app/core/models/general.model';
import { Message } from 'src/app/core/models/general.model';
import { environment } from 'src/app/environment/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

  constructor(private http: HttpClient){}
  private apiUrl = environment.urlBaseAdmin;
  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type': 'application/json',
    }),
  };

  private messages: Message[] = [];

  addMessage(message: Message): void {
    this.messages.push(message);
  }

  getMessages(): Message[] {
    return this.messages;
  }

  clearMessages(): void {
    this.messages = [];
  }

  getNotifications(idOrg: number): Observable<NotificationResponse> {
    return this.http
      .get<NotificationResponse>(`${this.apiUrl}Notificacion/GetNotificacion?IdOrganizacion=${idOrg}`)
      .pipe(
        map((dataResult: NotificationResponse) => {
          return dataResult;
        })
      );
  }

}
