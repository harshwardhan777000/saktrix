declare module 'howler' {
  export class Howl {
    constructor(properties: HowlProperties);
    play(): this;
    stop(): this;
    unload(): void;
  }
  
  interface HowlProperties {
    src: string[];
    loop?: boolean;
    volume?: number;
    preload?: boolean;
    onloaderror?: () => void;
    onplayerror?: () => void;
  }
}