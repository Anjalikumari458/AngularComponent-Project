import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface City { id: number; name: string; count: number; }
export interface Forecast { id: number; date: string; temperatureC: number; summary: string; cityId: number; cityName: string; }
export type NewForecast = Omit<Forecast, 'id' | 'cityName'>;

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  cities() { return this.http.get<City[]>('/api/cities'); }
  addCity(name: string) { return this.http.post<City>('/api/cities', { name }); }
  deleteCity(id: number) { return this.http.delete(`/api/cities/${id}`); }
  forecasts() { return this.http.get<Forecast[]>('/api/forecasts'); }
  addForecast(f: NewForecast) { return this.http.post('/api/forecasts', f); }
  deleteForecast(id: number) { return this.http.delete(`/api/forecasts/${id}`); }
}
