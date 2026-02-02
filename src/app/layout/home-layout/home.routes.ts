import {Routes} from '@angular/router';
import {HomeLayout} from './home-layout';
import {SportPage} from '../../features/sport-page/sport-page';

export const HOME_ROUTES: Routes = [
  {
    path: '',
    loadComponent: ()=> HomeLayout,
    loadChildren: ()=>[
      {
        path: '',
        loadComponent: ()=> SportPage
      }
    ]
  }
]
