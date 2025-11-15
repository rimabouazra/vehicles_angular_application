import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class ConfigService {
    public baseUrl: string;

  constructor() {
    // Set your base URL for assets here
    this.baseUrl = 'https://ev-database.continuousnet.com/';
  }

  getBaseUrl(): string {
    return this.baseUrl;
  }
}
