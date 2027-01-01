/** The script of YouTube's own player, the one script that comes from another site. */
const API_URL = 'https://www.youtube.com/iframe_api';
/** YouTube's privacy-enhanced address, which sets no cookies until something plays. */
const EMBED_HOST = 'https://www.youtube-nocookie.com';
const ENDED = 0;
const PLAYING = 1;

/** The part of `YT.Player` that is used here. */
interface YtPlayer {
  getIframe(): HTMLIFrameElement;
  playVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  destroy(): void;
}
interface YtEvent {
  target: YtPlayer;
  data?: number;
}
interface Yt {
  Player: new (element: HTMLElement, options: object) => YtPlayer;
}
type YtWindow = Window & { YT?: Yt; onYouTubeIframeAPIReady?: () => void };

let loading: Promise<Yt> | null = null;

/** Loads YouTube's script once. If it fails, the next player tries again. */
function loadApi(): Promise<Yt> {
  const page = window as YtWindow;
  loading ??= new Promise<Yt>((resolve, reject) => {
    page.onYouTubeIframeAPIReady = () => resolve(page.YT!);
    const script = document.createElement('script');
    script.src = API_URL;
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error('YouTube did not load.'));
    };
    document.head.append(script);
  });
  return loading;
}

/** One YouTube video, which waits at its start until `play` and then repeats. Ported from Ride One. */
export class YouTubePlayer {
  private player: YtPlayer | null = null;
  private ready = false;
  private wantsPlay = false;
  private destroyed = false;

  constructor(
    host: HTMLElement,
    readonly id: string,
    title: string,
    private readonly on: { playing: () => void; failed: () => void },
  ) {
    void this.load(host, title);
  }

  play(): void {
    this.wantsPlay = true;
    if (this.ready) this.player?.playVideo();
  }

  destroy(): void {
    this.destroyed = true;
    this.player?.destroy();
  }

  private async load(host: HTMLElement, title: string): Promise<void> {
    const api = await loadApi().catch(() => null);
    if (this.destroyed) return;
    if (!api) return this.on.failed();
    const element = document.createElement('div');
    host.append(element);
    this.player = new api.Player(element, {
      host: EMBED_HOST,
      videoId: this.id,
      width: '100%',
      height: '100%',
      playerVars: { controls: 0, disablekb: 1, playsinline: 1, rel: 0 },
      events: {
        onReady: ({ target }: YtEvent) => {
          if (this.destroyed) return;
          this.ready = true;
          const frame = target.getIframe();
          frame.title = title;
          frame.tabIndex = -1;
          if (this.wantsPlay) target.playVideo();
        },
        onStateChange: ({ data, target }: YtEvent) => {
          if (this.destroyed) return;
          if (data === PLAYING) this.on.playing();
          if (data !== ENDED) return;
          target.seekTo(0, true);
          target.playVideo();
        },
        onError: () => this.destroyed || this.on.failed(),
      },
    });
  }
}
