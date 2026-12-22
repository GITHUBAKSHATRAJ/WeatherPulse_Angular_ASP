import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Pizza } from '../models/pizza.model';

/**
 * Handles CRUD API communication for ContosoPizza menu items.
 */
@Injectable({
  providedIn: 'root',
})
export class PizzaService {
  private readonly endpoint = '/pizza';

  constructor(private readonly http: HttpClient) {}

  getAll(): Observable<Pizza[]> {
    return this.http.get<Pizza[]>(this.endpoint);
  }

  create(pizza: Omit<Pizza, 'id'>): Observable<Pizza> {
    return this.http.post<Pizza>(this.endpoint, pizza);
  }

  update(pizza: Pizza): Observable<void> {
    return this.http.put<void>(`${this.endpoint}/${pizza.id}`, pizza);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.endpoint}/${id}`);
  }
}
