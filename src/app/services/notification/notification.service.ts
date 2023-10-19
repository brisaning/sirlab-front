import { Injectable } from '@angular/core';
import { Message } from 'src/app/core/models/general.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {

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

}
