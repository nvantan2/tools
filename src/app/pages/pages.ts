import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatChipsModule } from '@angular/material/chips';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

type PageItem = {
  title: string;
  description: string;
  status: 'Published' | 'Draft' | 'Scheduled';
  updated: string;
  author: string;
  tags: string[];
};

type PageSection = {
  name: string;
  updated: string;
  pages: PageItem[];
};

@Component({
  selector: 'app-pages',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatMenuModule, MatDividerModule, MatChipsModule],
  template: `
    <section class="pages">
      <header class="page-header">
        <div>
          <h1>Pages</h1>
          <p>Organize content across your site and schedule updates with confidence.</p>
        </div>
        <div class="actions">
          <button mat-button>
            <mat-icon>history</mat-icon>
            Activity log
          </button>
          <button mat-flat-button color="primary">
            <mat-icon>add</mat-icon>
            New page
          </button>
        </div>
      </header>

      <section class="sections" *ngFor="let section of sections">
        <mat-card class="section-card">
          <mat-card-header>
            <div mat-card-avatar class="section-avatar">
              <mat-icon>folder</mat-icon>
            </div>
            <mat-card-title>{{ section.name }}</mat-card-title>
            <mat-card-subtitle>Last updated {{ section.updated }}</mat-card-subtitle>
            <button mat-icon-button [matMenuTriggerFor]="sectionMenu" aria-label="Section actions">
              <mat-icon>more_vert</mat-icon>
            </button>
          </mat-card-header>

          <mat-card-content>
            <article class="page-row" *ngFor="let page of section.pages; let last = last">
              <div class="page-main">
                <h3>{{ page.title }}</h3>
                <p>{{ page.description }}</p>
                <mat-chip-set aria-label="Tags" *ngIf="page.tags.length">
                  <mat-chip *ngFor="let tag of page.tags">{{ tag }}</mat-chip>
                </mat-chip-set>
              </div>
              <div class="page-meta">
                <div class="page-status" [class.published]="page.status === 'Published'" [class.draft]="page.status === 'Draft'" [class.scheduled]="page.status === 'Scheduled'">
                  <mat-icon>fiber_manual_record</mat-icon>
                  <span>{{ page.status }}</span>
                </div>
                <span class="page-updated">{{ page.updated }}</span>
                <span class="page-author">by {{ page.author }}</span>
                <div class="meta-actions">
                  <button mat-icon-button aria-label="Edit page">
                    <mat-icon>edit</mat-icon>
                  </button>
                  <button mat-icon-button aria-label="Preview page">
                    <mat-icon>visibility</mat-icon>
                  </button>
                </div>
              </div>
              <mat-divider *ngIf="!last"></mat-divider>
            </article>
          </mat-card-content>
        </mat-card>
      </section>
    </section>

    <mat-menu #sectionMenu="matMenu">
      <button mat-menu-item>
        <mat-icon>edit</mat-icon>
        Rename section
      </button>
      <button mat-menu-item>
        <mat-icon>timeline</mat-icon>
        View timeline
      </button>
      <button mat-menu-item>
        <mat-icon>archive</mat-icon>
        Archive section
      </button>
    </mat-menu>
  `,
  styles: `
    :host {
      display: block;
    }

    .pages {
      display: grid;
      gap: 1.75rem;
    }

    .page-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .page-header h1 {
      margin: 0;
      font: var(--mat-sys-headline-small);
    }

    .page-header p {
      margin: 0.5rem 0 0;
      max-width: 38rem;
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

    .sections {
      display: grid;
      gap: 1rem;
    }

    .section-card {
      border-radius: 20px;
      overflow: hidden;
    }

    .section-avatar {
      background: var(--mat-sys-secondary-container);
      color: var(--mat-sys-on-secondary-container);
      display: grid;
      place-items: center;
    }

    mat-card-header {
      align-items: center;
      gap: 0.5rem;
    }

    mat-card-header button {
      margin-left: auto;
    }

    .page-row {
      display: grid;
      gap: 1.25rem;
      grid-template-columns: minmax(0, 2fr) minmax(0, 1.2fr);
      padding: 1.25rem 0;
    }

    .page-row:first-of-type {
      padding-top: 0;
    }

    .page-main h3 {
      margin: 0;
      font: var(--mat-sys-title-medium);
    }

    .page-main p {
      margin: 0.5rem 0 0.75rem;
      color: var(--mat-sys-on-surface-variant);
    }

    mat-chip-set {
      display: flex;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    mat-chip {
      background: var(--mat-sys-surface-container-highest);
      color: var(--mat-sys-on-surface);
    }

    .page-meta {
      display: grid;
      justify-items: start;
      gap: 0.35rem;
      font: var(--mat-sys-body-small);
      color: var(--mat-sys-on-surface-variant);
    }

    .page-status {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      font-weight: 600;
    }

    .page-status mat-icon {
      font-size: 12px;
    }

    .page-status.published mat-icon {
      color: var(--mat-sys-primary);
    }

    .page-status.draft mat-icon {
      color: var(--mat-sys-tertiary);
    }

    .page-status.scheduled mat-icon {
      color: var(--mat-sys-secondary);
    }

    .meta-actions {
      display: flex;
      gap: 0.25rem;
    }

    @media (max-width: 959px) {
      .page-row {
        grid-template-columns: 1fr;
      }

      .page-meta {
        align-items: center;
        justify-items: stretch;
        border-top: 1px solid var(--mat-sys-outline-variant);
        padding-top: 1rem;
      }

      .meta-actions {
        justify-content: flex-end;
        width: 100%;
      }
    }
  `
})
export class Pages {
  protected readonly sections: PageSection[] = [
    {
      name: 'Marketing site',
      updated: '3 hours ago',
      pages: [
        {
          title: 'Homepage',
          description: 'Hero, highlights, and testimonials for the latest campaign.',
          status: 'Published',
          updated: 'Updated today · 12:40',
          author: 'Alex Rivera',
          tags: ['campaign', 'announcement']
        },
        {
          title: 'Pricing',
          description: 'Tier comparison, FAQs, and contact CTA.',
          status: 'Scheduled',
          updated: 'Goes live tomorrow at 08:00',
          author: 'Nora Patel',
          tags: ['sales', 'conversion']
        }
      ]
    },
    {
      name: 'Knowledge base',
      updated: 'Yesterday',
      pages: [
        {
          title: 'Getting started guide',
          description: 'Quick-start checklist with embedded video walkthrough.',
          status: 'Published',
          updated: 'Updated yesterday · 16:05',
          author: 'Chris Moreno',
          tags: ['onboarding', 'support']
        },
        {
          title: 'Billing FAQ',
          description: 'Answers for invoices, refunds, and contracts.',
          status: 'Draft',
          updated: 'Needs review · last touched 2 days ago',
          author: 'Taylor Brooks',
          tags: ['finance']
        }
      ]
    }
  ];
}
