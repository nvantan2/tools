import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';

type MediaAsset = {
  name: string;
  type: string;
  size: string;
  updated: string;
  thumbnail: string;
  tags: string[];
};

@Component({
  selector: 'app-media',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatChipsModule],
  template: `
    <section class="media-library">
      <header class="library-header">
        <div>
          <h1>Media library</h1>
          <p>All assets are optimized automatically and ready to embed anywhere on the site.</p>
        </div>
        <div class="actions">
          <button mat-button>
            <mat-icon>photo_filter</mat-icon>
            Generate variant
          </button>
          <button mat-flat-button color="primary">
            <mat-icon>cloud_upload</mat-icon>
            Upload files
          </button>
        </div>
      </header>

      <section class="asset-grid">
        <mat-card *ngFor="let asset of assets" class="asset-card">
          <div class="thumbnail" [style.background-image]="'url(' + asset.thumbnail + ')'">
            <button mat-icon-button class="quick-action" aria-label="More">
              <mat-icon>more_vert</mat-icon>
            </button>
          </div>
          <mat-card-content>
            <h3>{{ asset.name }}</h3>
            <p>{{ asset.type }} · {{ asset.size }}</p>
            <p class="meta">Updated {{ asset.updated }}</p>
            <mat-chip-set *ngIf="asset.tags.length">
              <mat-chip *ngFor="let tag of asset.tags">{{ tag }}</mat-chip>
            </mat-chip-set>
          </mat-card-content>
          <mat-card-actions>
            <button mat-stroked-button color="primary">
              <mat-icon>link</mat-icon>
              Copy URL
            </button>
            <button mat-button>Preview</button>
          </mat-card-actions>
        </mat-card>
      </section>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .media-library {
      display: grid;
      gap: 1.75rem;
    }

    .library-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
      align-items: center;
    }

    .library-header h1 {
      margin: 0;
      font: var(--mat-sys-headline-small);
    }

    .library-header p {
      margin: 0.5rem 0 0;
      max-width: 40rem;
      color: var(--mat-sys-on-surface-variant);
    }

    .actions {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }

    .actions button mat-icon {
      margin-right: 0.5rem;
    }

    .asset-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
      gap: 1.5rem;
    }

    .asset-card {
      border-radius: 20px;
      display: flex;
      flex-direction: column;
      overflow: hidden;
    }

    .thumbnail {
      padding-top: 62%;
      background-size: cover;
      background-position: center;
      position: relative;
    }

    .quick-action {
      position: absolute;
      top: 0.5rem;
      right: 0.5rem;
      backdrop-filter: blur(6px);
      background: rgba(0, 0, 0, 0.35);
      color: #fff;
    }

    mat-card-content {
      flex: 1;
    }

    mat-card-content h3 {
      margin: 1rem 0 0.5rem;
      font: var(--mat-sys-title-medium);
    }

    mat-card-content p {
      margin: 0.25rem 0;
      color: var(--mat-sys-on-surface-variant);
    }

    .meta {
      font: var(--mat-sys-label-medium);
    }

    mat-chip-set {
      margin-top: 0.75rem;
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
    }

    mat-card-actions {
      display: flex;
      gap: 0.5rem;
      padding: 1rem 1.5rem 1.5rem;
    }

    mat-card-actions button mat-icon {
      margin-right: 0.5rem;
    }
  `
})
export class Media {
  protected readonly assets: MediaAsset[] = [
    {
      name: 'Hero - Autumn campaign',
      type: 'Image · JPG',
      size: '1.8 MB',
      updated: '2 hours ago',
      thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
      tags: ['hero', 'campaign']
    },
    {
      name: 'App demo walkthrough',
      type: 'Video · MP4',
      size: '24 MB',
      updated: 'Today at 09:12',
      thumbnail: 'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?q=80&w=800&auto=format&fit=crop',
      tags: ['product', 'tutorial']
    },
    {
      name: 'Testimonials collage',
      type: 'Image · PNG',
      size: '860 KB',
      updated: 'Yesterday',
      thumbnail: 'https://images.unsplash.com/photo-1596496052627-3f7b1c26f520?q=80&w=800&auto=format&fit=crop',
      tags: ['social proof']
    }
  ];
}
