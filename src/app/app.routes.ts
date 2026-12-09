import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { Conferencelist } from './core/conferencelist/conferencelist';

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'conferences', component: Conferencelist },
];
