import { Component, ViewChild, signal } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

type NavItem = {
  label: string;
  icon: string;
  link: string;
  caption?: string;
};

@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    NgFor,
    NgIf,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  @ViewChild(MatSidenav) private readonly drawer?: MatSidenav;

  protected readonly title = signal('Content CMS');

  protected readonly user = {
    name: 'Content Manager',
    role: 'Editor'
  };

  protected readonly navItems: NavItem[] = [
    { label: 'Dashboard', icon: 'dashboard', link: '/' },
    { label: 'Pages', icon: 'description', link: '/pages', caption: 'Manage structured content' },
    { label: 'Media Library', icon: 'collections', link: '/media', caption: 'Assets & uploads' },
    {
      label: 'Convert Image to GIF',
      icon: 'gif_box',
      link: '/convert-image-to-gif',
      caption: 'Generate GIFs in the browser'
    },
    {
      label: 'Convert Video to GIF',
      icon: 'switch_video',
      link: '/convert-video-to-gif',
      caption: 'Turn clips into looping GIFs'
    },
    { label: 'Settings', icon: 'settings', link: '/settings', caption: 'Site configuration' }
  ];

  toggleSidenav(): void {
    this.drawer?.toggle();
  }

  closeOnMobile(): void {
    if (typeof window === 'undefined' || window.innerWidth >= 960) {
      return;
    }

    this.drawer?.close();
  }
}
