import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './pages/app/app.config';
import { App } from './pages/app/app';
import {LineSeriesModule, NumberAxisModule, CategoryAxisModule, ModuleRegistry} from 'ag-charts-community';


ModuleRegistry
  .registerModules([LineSeriesModule, NumberAxisModule, CategoryAxisModule]);

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
