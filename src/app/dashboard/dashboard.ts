import { CommonModule } from '@angular/common';
import { AfterViewInit, Component, OnDestroy, OnInit, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';

type ActivityItem = {
  title: string;
  description: string;
  meta: string;
  icon: string;
};

type DraftItem = {
  title: string;
  updated: string;
};

type StatCard = {
  label: string;
  value: string;
  change: string;
  icon: string;
  tone: 'primary' | 'secondary' | 'tertiary';
};

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatListModule],
  template: `
    <section class="dashboard">
      <header class="hero">
        <div>
          <p class="eyebrow">Today at a glance</p>
          <h1>Welcome back! Here's the latest activity.</h1>
          <p class="description">
            Review content performance, track editorial work, and keep the site fresh without
            needing anyone to sign in.
          </p>
        </div>
        <div class="hero-actions">
          <button mat-flat-button color="primary">
            <mat-icon>add</mat-icon>
            Create page
          </button>
          <button mat-stroked-button>
            <mat-icon>analytics</mat-icon>
            View reports
          </button>
        </div>
      </header>

      <section class="stats-grid">
        <mat-card *ngFor="let stat of stats()" class="stat-card" [ngClass]="stat.tone">
          <div class="stat-icon">
            <mat-icon>{{ stat.icon }}</mat-icon>
          </div>
          <div>
            <p class="stat-label">{{ stat.label }}</p>
            <p class="stat-value">{{ stat.value }}</p>
            <p class="stat-change">{{ stat.change }}</p>
          </div>
        </mat-card>
      </section>

      <section class="content-grid">
        <mat-card class="recent-activity">
          <mat-card-header>
            <mat-card-title>Recent activity</mat-card-title>
            <mat-card-subtitle>Auto-approved updates happening live</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <mat-nav-list>
              <a mat-list-item *ngFor="let item of activity">
                <mat-icon matListIcon>{{ item.icon }}</mat-icon>
                <span matLine>{{ item.title }}</span>
                <span matLine class="item-description">{{ item.description }}</span>
                <span matLine class="item-meta">{{ item.meta }}</span>
              </a>
            </mat-nav-list>
          </mat-card-content>
        </mat-card>

        <mat-card class="drafts">
          <mat-card-header>
            <mat-card-title>Drafts ready for review</mat-card-title>
            <mat-card-subtitle>Publish when you're ready</mat-card-subtitle>
          </mat-card-header>
          <mat-card-content>
            <mat-nav-list>
              <a mat-list-item *ngFor="let draft of drafts">
                <mat-icon matListIcon>pending</mat-icon>
                <span matLine>{{ draft.title }}</span>
                <span matLine class="item-meta">{{ draft.updated }}</span>
              </a>
            </mat-nav-list>
          </mat-card-content>
          <mat-card-actions align="end">
            <button mat-button color="primary">Go to content planner</button>
          </mat-card-actions>
        </mat-card>
      </section>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .dashboard {
      display: grid;
      gap: 2rem;
    }

    .hero {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1.5rem;
      background: var(--mat-sys-surface-container-high);
      border-radius: 24px;
      padding: 2.5rem 2rem;
      box-shadow: 0 12px 24px -16px rgba(0, 0, 0, 0.3);
    }

    .hero h1 {
      margin: 0.5rem 0 1rem;
      font: var(--mat-sys-headline-medium);
    }

    .hero .description {
      margin: 0;
      font: var(--mat-sys-body-large);
      color: var(--mat-sys-on-surface-variant);
      max-width: 36rem;
    }

    .eyebrow {
      margin: 0;
      font: var(--mat-sys-label-small);
      text-transform: uppercase;
      letter-spacing: 0.16em;
      color: var(--mat-sys-primary);
    }

    .hero-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
      align-items: center;
    }

    .hero-actions button mat-icon {
      margin-right: 0.5rem;
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 1.25rem;
    }

    .stat-card {
      display: grid;
      grid-template-columns: auto 1fr;
      gap: 1rem;
      align-items: center;
      border-radius: 20px;
      padding: 1.5rem;
    }

    .stat-card.primary {
      background: var(--mat-sys-primary-container);
      color: var(--mat-sys-on-primary-container);
    }

    .stat-card.secondary {
      background: var(--mat-sys-secondary-container);
      color: var(--mat-sys-on-secondary-container);
    }

    .stat-card.tertiary {
      background: var(--mat-sys-tertiary-container);
      color: var(--mat-sys-on-tertiary-container);
    }

    .stat-icon mat-icon {
      font-size: 32px;
    }

    .stat-label {
      margin: 0;
      font: var(--mat-sys-label-large);
      letter-spacing: 0.08em;
      text-transform: uppercase;
      opacity: 0.85;
    }

    .stat-value {
      margin: 0.25rem 0 0.5rem;
      font: var(--mat-sys-headline-small);
      font-weight: 600;
    }

    .stat-change {
      margin: 0;
      font: var(--mat-sys-body-medium);
      opacity: 0.9;
    }

    .content-grid {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
      gap: 1.5rem;
    }

    .recent-activity,
    .drafts {
      border-radius: 20px;
    }

    mat-card-title {
      font: var(--mat-sys-title-large);
    }

    mat-card-subtitle {
      font: var(--mat-sys-body-medium);
      color: var(--mat-sys-on-surface-variant);
    }

    .item-description {
      color: var(--mat-sys-on-surface-variant);
    }

    .item-meta {
      font: var(--mat-sys-label-medium);
      color: var(--mat-sys-on-surface-variant);
    }

    @media (max-width: 959px) {
      .content-grid {
        grid-template-columns: 1fr;
      }

      .hero {
        padding: 2rem 1.5rem;
      }
    }
  `
})
export class Dashboard implements OnInit, AfterViewInit, OnDestroy {
  private refreshIntervalId?: ReturnType<typeof setInterval>;

  protected readonly stats = signal<StatCard[]>([
    {
      label: 'Published pages',
      value: '24',
      change: '+3 this week',
      icon: 'auto_stories',
      tone: 'primary'
    },
    {
      label: 'Drafts in progress',
      value: '7',
      change: '2 due today',
      icon: 'pending_actions',
      tone: 'secondary'
    },
    {
      label: 'Media uploads',
      value: '182',
      change: '+12 today',
      icon: 'cloud_upload',
      tone: 'tertiary'
    }
  ]);

  protected readonly activity: ActivityItem[] = [
    {
      title: 'Updated “About Us” page',
      description: 'Headline and hero image refreshed automatically.',
      meta: 'Edited 2 hours ago',
      icon: 'edit_note'
    },
    {
      title: 'SEO report generated',
      description: 'Homepage score now 92/100 after latest publish.',
      meta: 'Generated 4 hours ago',
      icon: 'insights'
    },
    {
      title: 'Media library cleanup',
      description: 'Archived 6 unused assets older than 1 year.',
      meta: 'Completed yesterday',
      icon: 'auto_delete'
    }
  ];

  protected readonly drafts: DraftItem[] = [
    { title: 'Autumn campaign landing page', updated: 'Updated 1 hour ago' },
    { title: 'Press release – product launch', updated: 'Updated 6 hours ago' },
    { title: 'Knowledge base: onboarding checklist', updated: 'Updated yesterday' }
  ];

  ngOnInit(): void {
    // Simulate live stat updates so lifecycle usage is observable.
    this.refreshIntervalId = setInterval(() => {
      this.stats.update(current =>
        current.map((stat, index) =>
          index === 0
            ? {
                ...stat,
                value: (Number(stat.value) + 1).toString(),
                change: `+${Math.floor(Math.random() * 5) + 1} today`
              }
            : stat
        )
      );
    }, 15000);
  }

  ngAfterViewInit(): void {
    console.debug('Dashboard view initialized');
  }

  ngOnDestroy(): void {
    clearInterval(this.refreshIntervalId);
  }
}
