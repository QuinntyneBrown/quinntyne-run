import { MUSIC, SONGS, type Choice } from './choice';
import { YouTubePlayer } from './youtube-player';

const NOT_PLAYING_MS = 10_000;

/**
 * What plays during one race: from GO until the race is left, again and again. The race never waits for it.
 * Nothing is fetched from YouTube unless a YouTube sound is chosen.
 */
export class RaceMusic {
  private audio: HTMLAudioElement | null = null;
  private video: YouTubePlayer | null = null;
  private started = false;
  private timer = 0;

  /** `box` holds the picture. `problem` says what cannot play, or null once it does. */
  constructor(
    private readonly box: HTMLElement,
    private readonly problem: (words: string | null) => void,
  ) {}

  choose({ sound, song }: Choice): void {
    const youtube = sound === 'youtube-video' || sound === 'youtube-audio';
    // Showing or hiding the picture keeps the same player, so the song carries on.
    this.box.dataset.sound = sound;
    this.box.inert = sound !== 'youtube-video';
    if (youtube ? this.video?.id === song : sound === 'music' && this.audio) return;

    this.stop();
    this.problem(null);
    if (youtube) {
      const failed = () => this.failed('YouTube can’t play');
      const title = SONGS.find((s) => s.id === song)?.title ?? 'Music';
      this.video = new YouTubePlayer(this.box, song, title, { playing: () => this.playing(), failed });
    } else if (sound === 'music') {
      this.audio = new Audio(MUSIC.file);
      this.audio.loop = true;
    }
    if (this.started) this.play();
  }

  /** Call it at GO. */
  start(): void {
    this.started = true;
    this.play();
  }

  /** Stops everything and lets it go. */
  stop(): void {
    clearTimeout(this.timer);
    this.video?.destroy();
    this.video = null;
    this.audio?.pause();
    this.audio?.removeAttribute('src');
    this.audio = null;
    this.box.replaceChildren();
  }

  private play(): void {
    const { audio, video } = this;
    audio?.play().catch(() => audio === this.audio && this.failed('The music can’t play'));
    if (!video) return;
    video.play();
    // A blocked or lost connection is silent, so a song that has not begun by now has failed.
    this.timer = window.setTimeout(() => this.failed('YouTube can’t play'), NOT_PLAYING_MS);
  }

  private playing(): void {
    clearTimeout(this.timer);
    this.problem(null);
  }

  private failed(words: string): void {
    clearTimeout(this.timer);
    this.problem(words);
  }
}
