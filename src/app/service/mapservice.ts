import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class MapService {
  // Ajuste le port si ton backend Spring Boot tourne sur un autre port (ex: 8080)
  private apiUrl = 'http://localhost:8081/api/map';

  constructor(private http: HttpClient) {}

  getAllBureaux(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bureaux`);
  }

  searchBureaux(query: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/bureaux/search?query=${query}`);
  }
}