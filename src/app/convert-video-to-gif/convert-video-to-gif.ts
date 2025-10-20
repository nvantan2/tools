import { CommonModule } from '@angular/common';
import {
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  computed,
  inject,
  signal,
  ViewChild
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import CoreVideoToGif from 'core-video-to-gif';

type VideoMeta = {
  width: number;
  height: number;
  duration: number;
};

@Component({
  selector: 'app-convert-video-to-gif',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
    MatDividerModule,
    MatProgressBarModule,
    MatTooltipModule,
    MatSnackBarModule,
    MatSelectModule
  ],
  templateUrl: './convert-video-to-gif.html',
  styleUrls: ['./convert-video-to-gif.scss']
})
export class ConvertVideoToGif implements OnDestroy {
  @ViewChild('previewVideo')
  private previewVideo?: ElementRef<HTMLVideoElement>;

  @ViewChild('videoContainer')
  private videoContainer?: ElementRef<HTMLElement>;

  private readonly snackBar = inject(MatSnackBar);
  private readonly zone = inject(NgZone);

  private objectUrl: string | null = null;

  protected framesPerGif = 24;
  protected readonly selectedFile = signal<File | null>(null);
  protected readonly videoPreviewUrl = signal<string | null>(null);
  protected readonly videoMeta = signal<VideoMeta | null>(null);
  protected readonly gifResult = signal<string | null>(null);
  protected readonly posterFrame = signal<string | null>(null);
  protected readonly isConverting = signal(false);
  protected readonly progress = signal(0);
  protected readonly isDragOver = signal(false);

  protected readonly fileInfo = computed(() => {
    const file = this.selectedFile();
    const meta = this.videoMeta();
    if (!file) {
      return null;
    }

    const sizeMb = file.size / (1024 * 1024);
    const sizeLabel = `${sizeMb.toFixed(1)} MB`;
    const dimensionLabel = meta ? `${meta.width}×${meta.height}` : 'Loading…';
    const durationLabel = meta ? `${meta.duration.toFixed(1)}s` : '…';
    return `${dimensionLabel} · ${durationLabel} · ${sizeLabel}`;
  });

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (file) {
      this.prepareFile(file);
    }
  }

  onDragOver(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(true);
  }

  onDragLeave(): void {
    this.isDragOver.set(false);
  }

  onDrop(event: DragEvent): void {
    event.preventDefault();
    this.isDragOver.set(false);

    const file = event.dataTransfer?.files?.[0];
    if (file) {
      this.prepareFile(file);
    }
  }

  async convertToGif(): Promise<void> {
    const file = this.selectedFile();
    const meta = this.videoMeta();
    const videoElement = this.previewVideo?.nativeElement ?? null;

    if (!file || !meta || !videoElement) {
      this.snackBar.open('Select a video before converting.', 'Dismiss', { duration: 2500 });
      return;
    }

    if (meta.duration <= 0) {
      this.snackBar.open('Could not determine the video duration.', 'Dismiss', { duration: 2500 });
      return;
    }

    this.isConverting.set(true);
    this.progress.set(5);
    this.gifResult.set(null);

    const fps = this.calculateTargetFps(meta.duration);
    const maxTime = Math.max(Math.ceil(meta.duration) + 2, 12);
    let completed = false;

    const handleResult = (dataUrl: string) => {
      if (completed) {
        return;
      }
      completed = true;
      this.zone.run(() => {
        this.progress.set(100);
        this.gifResult.set(dataUrl);
        this.isConverting.set(false);
        this.snackBar.open('GIF ready to download!', 'Nice', { duration: 3000 });
      });
    };

    try {
      const converter = new CoreVideoToGif({
        el: videoElement,
        parentEl: this.videoContainer?.nativeElement,
        width: meta.width,
        height: meta.height,
        maxTime,
        fps,
        quality: 10,
        shotAnimation: false,
        onStartShot: () => {
          this.zone.run(() => {
            this.progress.set(25);
          });
        },
        onGifProcess: () => {
          this.zone.run(() => {
            if (!completed) {
              this.progress.set(65);
            }
          });
        },
        onGifFinished: handleResult
      });

      converter.shot(
        {
          start: 0,
          end: meta.duration,
          fps
        },
        handleResult
      );
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unknown error';
      this.zone.run(() => {
        this.isConverting.set(false);
        this.progress.set(0);
        this.snackBar.open(`Conversion failed: ${message}`, 'Dismiss', { duration: 3500 });
      });
    }
  }

  downloadResult(): void {
    const result = this.gifResult();
    if (!result) {
      return;
    }

    const anchor = document.createElement('a');
    anchor.href = result;
    anchor.download = this.buildResultFileName(this.selectedFile()?.name ?? 'video');
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  }

  async copyResult(): Promise<void> {
    const result = this.gifResult();
    if (!result) {
      return;
    }

    if (!navigator.clipboard) {
      this.snackBar.open('Clipboard access is not supported in this browser.', 'Dismiss', {
        duration: 3500
      });
      return;
    }

    try {
      await navigator.clipboard.writeText(result);
      this.snackBar.open('GIF data URL copied to clipboard.', 'Great', { duration: 2500 });
    } catch {
      this.snackBar.open('Failed to copy GIF data URL.', 'Dismiss', { duration: 3500 });
    }
  }

  clearSelection(): void {
    this.releaseObjectUrl();
    this.selectedFile.set(null);
    this.videoPreviewUrl.set(null);
    this.videoMeta.set(null);
    this.gifResult.set(null);
    this.posterFrame.set(null);
    this.progress.set(0);
    this.isConverting.set(false);
  }

  ngOnDestroy(): void {
    this.releaseObjectUrl();
  }

  private async prepareFile(file: File): Promise<void> {
    this.clearSelection();
    this.selectedFile.set(file);

    const objectUrl = URL.createObjectURL(file);
    this.objectUrl = objectUrl;
    this.videoPreviewUrl.set(objectUrl);

    try {
      const meta = await this.loadVideoMetadata(objectUrl);
      this.videoMeta.set(meta);
      const poster = await this.capturePosterFrame(objectUrl);
      if (poster) {
        this.posterFrame.set(poster);
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : 'Unable to read video metadata.';
      this.snackBar.open(message, 'Dismiss', { duration: 3500 });
      this.clearSelection();
    }
  }

  private loadVideoMetadata(url: string): Promise<VideoMeta> {
    return new Promise((resolve, reject) => {
      const video = document.createElement('video');

      const onLoaded = () => {
        cleanup();
        if (!video.videoWidth || !video.videoHeight || !isFinite(video.duration)) {
          reject(new Error('Unable to read metadata from the selected video.'));
          return;
        }
        resolve({
          width: Math.round(video.videoWidth),
          height: Math.round(video.videoHeight),
          duration: video.duration
        });
      };

      const onError = () => {
        cleanup();
        reject(new Error('Unable to read metadata from the selected video.'));
      };

      const cleanup = () => {
        video.removeEventListener('loadedmetadata', onLoaded);
        video.removeEventListener('error', onError);
        video.src = '';
      };

      video.addEventListener('loadedmetadata', onLoaded, { once: true });
      video.addEventListener('error', onError, { once: true });
      video.preload = 'metadata';
      video.muted = true;
      video.playsInline = true;
      video.crossOrigin = 'anonymous';
      video.src = url;
      video.load();
    });
  }

  private capturePosterFrame(url: string): Promise<string | null> {
    return new Promise((resolve) => {
      const video = document.createElement('video');

      const onLoadedData = () => {
        const width = video.videoWidth;
        const height = video.videoHeight;
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d');

        if (!context) {
          cleanup();
          resolve(null);
          return;
        }

        context.drawImage(video, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.85);
        cleanup();
        resolve(dataUrl);
      };

      const onError = () => {
        cleanup();
        resolve(null);
      };

      const cleanup = () => {
        video.removeEventListener('loadeddata', onLoadedData);
        video.removeEventListener('error', onError);
        video.src = '';
      };

      video.addEventListener('loadeddata', onLoadedData, { once: true });
      video.addEventListener('error', onError, { once: true });
      video.preload = 'auto';
      video.muted = true;
      video.playsInline = true;
      video.crossOrigin = 'anonymous';
      video.src = url;
      video.load();
    });
  }

  private buildResultFileName(originalName: string): string {
    const base = originalName.replace(/\.[^/.]+$/, '');
    return `${base || 'video'}-converted.gif`;
  }

  private calculateTargetFps(duration: number): number {
    if (duration <= 0) {
      return 6;
    }
    const fps = Math.round(this.framesPerGif / Math.max(duration, 1));
    return Math.min(30, Math.max(1, fps));
  }

  private releaseObjectUrl(): void {
    if (this.objectUrl) {
      URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
    }
  }
}
