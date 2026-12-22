import { Component, computed, inject, signal } from '@angular/core';
import { ApiService, Forecast } from './api.service';

@Component({
  selector: 'app-forecast-list',
  standalone: true,
  template: `<h1>Forecasts</h1>
    <input placeholder="Search city" (input)="query.set($any($event.target).value)">
    @if (error()) { <p class="error">{{ error() }}</p> }
    <div class="wrap"><table>
      <tr><th>City</th><th>Date</th><th>°C</th><th>Summary</th><th></th></tr>
      @for (f of filtered(); track f.id) {
        <tr><td>{{ f.cityName }}</td><td>{{ f.date }}</td><td>{{ f.temperatureC }}</td><td>{{ f.summary }}</td>
          <td><button (click)="remove(f.id)">Delete</button></td></tr>
      } @empty { <tr><td colspan="5">No forecasts found.</td></tr> }
    </table></div>`
})
export class ForecastListComponent {
  private api = inject(ApiService);
  items = signal<Forecast[]>([]);
  query = signal('');
  error = signal('');
  filtered = computed(() => this.items().filter(f => f.cityName.toLowerCase().includes(this.query().toLowerCase())));
  constructor() { this.load(); }
  load() {
    this.api.forecasts().subscribe({ next: d => this.items.set(d), error: () => this.error.set('Could not load forecasts.') });
  }
  remove(id: number) {
    this.api.deleteForecast(id).subscribe({ next: () => this.load(), error: () => this.error.set('Delete failed.') });
  }
}
