import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatSlideToggleModule,
    MatDividerModule,
    MatButtonModule,
    MatIconModule
  ],
  template: `
    <section class="settings">
      <header class="settings-header">
        <div>
          <h1>Site settings</h1>
          <p>Control publishing defaults, workflows, and notifications in one place.</p>
        </div>
        <button mat-stroked-button color="primary" (click)="reset()">
          <mat-icon>restart_alt</mat-icon>
          Reset changes
        </button>
      </header>

      <form [formGroup]="form" (ngSubmit)="save()">
        <div class="settings-grid">
          <mat-card>
            <mat-card-header>
              <mat-card-title>General</mat-card-title>
              <mat-card-subtitle>Information visitors see across the site</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content>
              <mat-form-field appearance="outline">
                <mat-label>Site name</mat-label>
                <input matInput formControlName="siteName" />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Primary domain</mat-label>
                <input matInput formControlName="domain" />
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Support email</mat-label>
                <input matInput type="email" formControlName="supportEmail" />
              </mat-form-field>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-card-title>Workflow</mat-card-title>
              <mat-card-subtitle>Automation keeps content moving</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content formGroupName="workflow">
              <mat-form-field appearance="outline">
                <mat-label>Default workflow</mat-label>
                <mat-select formControlName="defaultFlow">
                  <mat-option value="editorial">Editorial review</mat-option>
                  <mat-option value="lightweight">Lightweight approvals</mat-option>
                  <mat-option value="auto">Auto publish</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-form-field appearance="outline">
                <mat-label>Publish window</mat-label>
                <mat-select formControlName="publishWindow">
                  <mat-option value="immediate">Publish immediately</mat-option>
                  <mat-option value="scheduled">Only within scheduled windows</mat-option>
                  <mat-option value="manual">Hold for manual release</mat-option>
                </mat-select>
              </mat-form-field>

              <mat-slide-toggle formControlName="autoArchive">
                Automatically archive outdated content
              </mat-slide-toggle>
              <mat-slide-toggle formControlName="autoTagging">
                Apply AI-generated tags on publish
              </mat-slide-toggle>
            </mat-card-content>
          </mat-card>

          <mat-card>
            <mat-card-header>
              <mat-card-title>Notifications</mat-card-title>
              <mat-card-subtitle>Keep the team aligned with timely updates</mat-card-subtitle>
            </mat-card-header>
            <mat-card-content formGroupName="notifications">
              <mat-slide-toggle formControlName="email">
                Email digest for published content
              </mat-slide-toggle>
              <mat-slide-toggle formControlName="slack">
                Send release summary to Slack
              </mat-slide-toggle>
              <mat-slide-toggle formControlName="weeklySummary">
                Weekly performance recap
              </mat-slide-toggle>
            </mat-card-content>
          </mat-card>
        </div>

        <mat-divider></mat-divider>

        <footer class="form-footer">
          <p class="hint">
            Live changes are visible instantly. Publish without logging in by sharing the preview links
            above.
          </p>
          <div class="footer-actions">
            <button mat-button type="button" (click)="reset()">Discard</button>
            <button mat-flat-button color="primary" type="submit">Save changes</button>
          </div>
        </footer>
      </form>
    </section>
  `,
  styles: `
    :host {
      display: block;
    }

    .settings {
      display: grid;
      gap: 1.75rem;
    }

    .settings-header {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: 1rem;
      align-items: center;
    }

    .settings-header h1 {
      margin: 0;
      font: var(--mat-sys-headline-small);
    }

    .settings-header p {
      margin: 0.5rem 0 0;
      color: var(--mat-sys-on-surface-variant);
      max-width: 36rem;
    }

    form {
      display: grid;
      gap: 1.5rem;
    }

    .settings-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 1.25rem;
    }

    mat-card {
      border-radius: 20px;
    }

    mat-card-content {
      display: grid;
      gap: 1rem;
      padding-top: 0.5rem;
    }

    mat-form-field {
      width: 100%;
    }

    .form-footer {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
    }

    .hint {
      margin: 0;
      color: var(--mat-sys-on-surface-variant);
      max-width: 34rem;
    }

    .footer-actions {
      display: flex;
      gap: 0.75rem;
      align-items: center;
    }

    @media (max-width: 959px) {
      .form-footer {
        flex-direction: column;
        align-items: stretch;
      }

      .footer-actions {
        justify-content: flex-end;
      }
    }
  `
})
export class Settings {
  private readonly fb = inject(FormBuilder);

  protected readonly form = this.fb.nonNullable.group({
    siteName: 'Content CMS',
    domain: 'https://content.example.com',
    supportEmail: 'support@example.com',
    workflow: this.fb.nonNullable.group({
      defaultFlow: 'editorial',
      publishWindow: 'scheduled',
      autoArchive: true,
      autoTagging: true
    }),
    notifications: this.fb.nonNullable.group({
      email: true,
      slack: false,
      weeklySummary: true
    })
  });

  private readonly initialValue = this.form.getRawValue();

  save(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    console.table(this.form.value);
  }

  reset(): void {
    this.form.reset(this.initialValue);
  }
}
