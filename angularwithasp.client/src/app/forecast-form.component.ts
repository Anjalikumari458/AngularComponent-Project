import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ApiService, City, NewForecast } from './api.service';

@Component({
  selector: 'app-forecast-form',
  standalone: true,
  imports: [FormsModule],
  template: `<h1>Add forecast</h1>
    <form class="stack" #form="ngForm" (ngSubmit)="save()">
      <label>City <select name="city" [(ngModel)]="model.cityId" required>
        @for (c of cities(); track c.id) { <option [ngValue]="c.id">{{ c.name }}</option> }
      </select></label>
      <label>Date <input type="date" name="date" [(ngModel)]="model.date" required></label>
      <label>Temperature (°C) <input type="number" name="temp" [(ngModel)]="model.temperatureC" required min="-60" max="60" step="1"></label>
      <label>Summary <input name="summary" [(ngModel)]="model.summary" required maxlength="100"></label>
      <button [disabled]="form.invalid || !model.cityId">Save forecast</button>
    </form>
    @if (error()) { <p class="error">{{ error() }}</p> }`
})
export class ForecastFormComponent {
  private api = inject(ApiService);
  private router = inject(Router);
  cities = signal<City[]>([]);
  error = signal('');
  model: NewForecast = { cityId: 0, date: '', temperatureC: 25, summary: '' };
  constructor() {
    this.api.cities().subscribe({ next: d => this.cities.set(d), error: () => this.error.set('Could not load cities.') });
  }
  save() {
    this.api.addForecast(this.model).subscribe({
      next: () => this.router.navigate(['/forecasts']),
      error: () => this.error.set('Save failed. Check the values.')
    });
  }
}
