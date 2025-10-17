import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { Media } from './media/media';
import { Pages } from './pages/pages';
import { Settings } from './settings/settings';

export const routes: Routes = [
  { path: '', component: Dashboard, title: 'Dashboard' },
  { path: 'pages', component: Pages, title: 'Pages' },
  { path: 'media', component: Media, title: 'Media Library' },
  { path: 'settings', component: Settings, title: 'Settings' },
  { path: '**', redirectTo: '' }
];
