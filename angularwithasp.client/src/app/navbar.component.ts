import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `<nav>
    <a routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Dashboard</a>
    <a routerLink="/forecasts" routerLinkActive="active">Forecasts</a>
    <a routerLink="/add" routerLinkActive="active">Add forecast</a>
    <a routerLink="/cities" routerLinkActive="active">Cities</a>
  </nav>`
})
export class NavbarComponent {}
