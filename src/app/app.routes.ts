import { Routes } from '@angular/router';

import { Dashboard } from './dashboard/dashboard';
import { ConvertVideoToGif } from './convert-video-to-gif/convert-video-to-gif';
import { Media } from './media/media';
import { Pages } from './pages/pages';
import { Settings } from './settings/settings';

export const routes: Routes = [
  { path: '', component: Dashboard, title: 'Dashboard' },
  { path: 'pages', component: Pages, title: 'Pages' },
  { path: 'media', component: Media, title: 'Media Library' },
  {
    path: 'convert-video-to-gif',
    component: ConvertVideoToGif,
    title: 'Convert Video to GIF'
  },
  { path: 'settings', component: Settings, title: 'Settings' },
  { path: '**', redirectTo: '' }
];
