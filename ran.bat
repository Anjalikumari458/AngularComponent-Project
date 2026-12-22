@echo off
start "Backend" cmd /k "cd /d C:\Projects\AngularWithASP\AngularWithASP.Server && dotnet run --launch-profile https"
timeout /t 15
start "Frontend" cmd /k "cd /d C:\Projects\AngularWithASP\angularwithasp.client && ng serve --proxy-config src/proxy.conf.js --open"