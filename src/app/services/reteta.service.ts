import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface Reteta {
  id: string;
  titlu: string;
  descriere: string;
  imagineUrl: string;
  ingrediente: string;
}
export interface FavoriteDto {
  utilizatorId: string;
  retetaId: string;
}


@Injectable({
  providedIn: 'root'
})
export class RetetaService {
  private apiUrl = 'https://localhost:7133/api/retete';

  constructor(private http: HttpClient) {}

  getRetete(): Observable<Reteta[]> {
    return this.http.get<Reteta[]>(this.apiUrl);
  }
  adaugaReteta(dto: { utilizatorId: string, retetaId: string }): Observable<any> {
  return this.http.post('https://localhost:7133/api/Favorite/adaugare-favorite', dto);
}
getRandomRetete(): Observable<Reteta[]> {
  return this.http.get<Reteta[]>('https://localhost:7133/api/Retete/random');
}
getRetetaById(id: string): Observable<Reteta> {
  return this.http.get<Reteta>(`${this.apiUrl}/${id}`);
}


}
