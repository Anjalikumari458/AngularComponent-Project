# Weather Management: ASP.NET Core + EF Core (SQLite) + Angular 17+

## Setup
1. Visual Studio mein "Angular and ASP.NET Core" template se project banao, naam: AngularWithASP.
2. AngularWithASP.Server par NuGet package add karo: Microsoft.EntityFrameworkCore.Sqlite
   (major version apne .NET version jaisa rakho).
3. Is zip ki files same folders mein copy/replace karo.
4. Delete karo: WeatherForecast.cs, Controllers/WeatherForecastController.cs,
   aur client ke src/app mein app.module.ts, app-routing.module.ts, app.ts,
   app.config.ts, app.routes.ts, *.spec.ts (jo bhi maujood ho).
5. src/proxy.conf.js mein fallback port (7049) ko launchSettings.json wale https port se match karo.
6. F5. Database (weather.db) pehli run par khud ban jayega.

## Features
- 5 components: Navbar, Dashboard, Forecast list, Forecast form, City manager
- EF Core: City 1-to-many Forecast, seed data, cascade delete
- REST API: GET / POST / DELETE
