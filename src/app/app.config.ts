import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection, isDevMode } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { taskReducer } from './core/store/reducers/task.reducers';
import { TaskEffects } from './core/store/effects/task.effect';
import { CatEffect } from './core/store/effects/cat.effect';
import { StatusEffect } from './core/store/effects/status.effect';
import { statusReducer } from './core/store/reducers/status.reducers';
import { catReducer } from './core/store/reducers/cat.reducers';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
		provideStore({
			tasks: taskReducer,
			statuses: statusReducer,
			categories: catReducer
		}), // register reducer at root
    provideEffects([TaskEffects, CatEffect, StatusEffect]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
]
};
