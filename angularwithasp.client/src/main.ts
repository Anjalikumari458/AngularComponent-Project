import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { AppComponent } from './app/app.component';
import { DashboardComponent } from './app/dashboard.component';
import { ForecastListComponent } from './app/forecast-list.component';
import { ForecastFormComponent } from './app/forecast-form.component';
import { CityManagerComponent } from './app/city-manager.component';

bootstrapApplication(AppComponent, {
  providers: [
    provideHttpClient(),
    provideRouter([
      { path: '', component: DashboardComponent },
      { path: 'forecasts', component: ForecastListComponent },
      { path: 'add', component: ForecastFormComponent },
      { path: 'cities', component: CityManagerComponent },
      { path: '**', redirectTo: '' }
    ])
  ]
}).catch(err => console.error(err));
