import { Component, inject, signal } from '@angular/core';
import { ApiService, City } from './api.service';

@Component({
  selector: 'app-city-manager',
  standalone: true,
  template: `<h1>Cities</h1>
    <input #box placeholder="City name" maxlength="60">
    <button (click)="add(box)">Add city</button>
    @if (error()) { <p class="error">{{ error() }}</p> }
    <table>
      @for (c of cities(); track c.id) {
        <tr><td>{{ c.name }}</td><td>{{ c.count }} forecasts</td>
          <td><button (click)="remove(c)">Delete</button></td></tr>
      }
    </table>`
})
export class CityManagerComponent {
  private api = inject(ApiService);
  cities = signal<City[]>([]);
  error = signal('');
  constructor() { this.load(); }
  load() {
    this.api.cities().subscribe({ next: d => this.cities.set(d), error: () => this.error.set('Could not load cities.') });
  }
  add(box: HTMLInputElement) {
    if (!box.value.trim()) return;
    this.api.addCity(box.value).subscribe({
      next: () => { box.value = ''; this.load(); },
      error: () => this.error.set('Could not add city.')
    });
  }
  remove(c: City) {
    this.api.deleteCity(c.id).subscribe({ next: () => this.load(), error: () => this.error.set('Delete failed.') });
  }
}
