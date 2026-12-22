import { Component, computed, inject, signal } from '@angular/core';
import { ApiService, Forecast } from './api.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  template: `<h1>Weather dashboard</h1>
    @if (error()) { <p class="error">{{ error() }}</p> }
    <p>Total forecasts: <b>{{ items().length }}</b></p>
    <p>Average temperature: <b>{{ average() }} °C</b></p>
    <p>Hottest record: <b>{{ hottest() }}</b></p>`
})
export class DashboardComponent {
  items = signal<Forecast[]>([]);
  error = signal('');
  average = computed(() => this.items().length
    ? (this.items().reduce((s, f) => s + f.temperatureC, 0) / this.items().length).toFixed(1) : '-');
  hottest = computed(() => {
    const top = [...this.items()].sort((a, b) => b.temperatureC - a.temperatureC)[0];
    return top ? `${top.cityName}, ${top.temperatureC} °C` : '-';
  });
  constructor() {
    inject(ApiService).forecasts().subscribe({
      next: d => this.items.set(d),
      error: () => this.error.set('Could not load data. Check that the API is running.')
    });
  }
}
