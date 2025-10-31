import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Breadcrumb } from 'src/app/models/Breadcrumb';

@Injectable({
  providedIn: 'root'
})

export class BreadcrumbService {
  private breadcrumbsSubject = new BehaviorSubject<Breadcrumb[]>([]);
  breadcrumbs$ = this.breadcrumbsSubject.asObservable();

  private history: Breadcrumb[] = [];

  setBreadcrumbs(breadcrumbs: Breadcrumb[]) {
    this.history = breadcrumbs;
    this.breadcrumbsSubject.next([...this.history]);
  }

  push(breadcrumb: Breadcrumb) {
    this.history.push(breadcrumb);
    this.breadcrumbsSubject.next([...this.history]);
  }

  pop() {
    if (this.history.length > 1) {
      this.history.pop();
      this.breadcrumbsSubject.next([...this.history]);
      return this.history[this.history.length - 1];
    }
    return null;
  }

  clear() {
    this.history = [];
    this.breadcrumbsSubject.next([]);
  }

  getCurrent(): Breadcrumb | null {
    return this.history.length > 0 ? this.history[this.history.length - 1] : null;
  }

  getHistory(): Breadcrumb[] {
    return [...this.history];
  }
}