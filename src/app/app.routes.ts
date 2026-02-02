import {Routes} from '@angular/router';
import {SportPage} from './features/sport-page/sport-page';
import {HOME_ROUTES} from './layout/home-layout/home.routes';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () => HOME_ROUTES
  }
];
