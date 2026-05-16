import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class VerificationService {
  private apiUrl = 'http://localhost:8081/api/verification';

  constructor(private http: HttpClient) { }

  getVerification(pvNumber: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${pvNumber}`);
  }

  getAudit(pvNumber: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/${pvNumber}/audit`);
  }
}