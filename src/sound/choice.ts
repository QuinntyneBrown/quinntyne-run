/** What plays during a race. `youtube-audio` plays a video with its picture hidden. */
export type Sound = 'music' | 'none' | 'youtube-video' | 'youtube-audio';

export interface Song {
  /** The video's id at YouTube. */
  id: string;
  title: string;
  by: string;
}

export interface Choice {
  sound: Sound;
  song: string;
}

export const MUSIC = { file: 'music/beautiful-boom-bap.mp3', title: 'Beautiful Boom Bap' };

export const SOUNDS: { sound: Sound; name: string; hint: string }[] = [
  { sound: 'music', name: 'Music', hint: MUSIC.title },
  { sound: 'youtube-audio', name: 'YouTube audio', hint: 'The video’s sound alone' },
  { sound: 'youtube-video', name: 'YouTube video', hint: 'In the corner of the race' },
  { sound: 'none', name: 'No music', hint: '' },
];

/** Ride One's playlist. */
export const SONGS: Song[] = [
  { id: 'xfgZRgPkoME', title: 'Soca 2026 Mix', by: 'DJ Ana, Fort George' },
  { id: 'uxzgYztkaB4', title: 'Soca 2027 Mix', by: 'DJ Ana, Los Angeles' },
];

const KEY = 'quinntyne-run.sound';

/** The choice kept on this device. Anything unknown counts as never kept. */
export function keptChoice(): Choice {
  let kept: Partial<Choice> | null = null;
  try {
    kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Choice> | null;
  } catch {
    // Storage is blocked or spoiled.
  }
  return {
    sound: SOUNDS.find((s) => s.sound === kept?.sound)?.sound ?? 'music',
    song: (SONGS.find((s) => s.id === kept?.song) ?? SONGS[0]).id,
  };
}

export function keepChoice(choice: Choice): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // Storage is full or blocked. The choice lasts for this race.
  }
}
