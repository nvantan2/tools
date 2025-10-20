type CoreVideoToGifHook = (dataUrl: string) => void;

type CoreVideoToGifOptions = {
  el: HTMLVideoElement;
  parentEl?: HTMLElement;
  width?: number;
  height?: number;
  fps?: number;
  maxTime?: number;
  quality?: number;
  shotAnimation?: boolean;
  onStartShot?: () => void;
  onGifProcess?: () => void;
  onGifFinished?: CoreVideoToGifHook;
};

type CoreVideoToGifShotOptions = {
  start: number;
  end: number;
  fps?: number;
};

declare module 'core-video-to-gif' {
  export default class CoreVideoToGif {
    constructor(options: CoreVideoToGifOptions);
    shot(options: CoreVideoToGifShotOptions, callback: CoreVideoToGifHook): void;
  }
}
