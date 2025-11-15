// modal.service.ts

import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ModalService {
  private carDataSubject = new BehaviorSubject<any>(null);

  constructor() { }

  setCarData(data: any) {
    this.carDataSubject.next(data);
  }

  getCarData() {
    return this.carDataSubject.asObservable();
  }
}
