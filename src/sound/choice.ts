/** What plays during a race. `youtube-audio` plays a video with its picture hidden. */
export type Sound = 'youtube-video' | 'youtube-audio' | 'none';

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

export const SOUNDS: { sound: Sound; name: string; hint: string }[] = [
  { sound: 'youtube-video', name: 'YouTube video', hint: 'In the corner of the race' },
  { sound: 'youtube-audio', name: 'YouTube audio only', hint: 'The same song, without the picture' },
  { sound: 'none', name: 'No music', hint: '' },
];

/** The YouTube songs. The first one is the default. */
export const SONGS: Song[] = [
  { id: 'uxzgYztkaB4', title: 'Soca 2027 Mix', by: 'DJ Ana, Los Angeles' },
  { id: 'xfgZRgPkoME', title: 'Soca 2026 Mix', by: 'DJ Ana, Fort George' },
];

const KEY = 'quinntyne-run.sound';

/** The choice kept on this device. One with a sound that no longer exists counts as never kept. */
export function keptChoice(): Choice {
  let kept: Partial<Choice> | null = null;
  try {
    kept = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<Choice> | null;
  } catch {
    // Storage is blocked or spoiled.
  }
  const sound = SOUNDS.find((s) => s.sound === kept?.sound)?.sound;
  const song = sound && SONGS.find((s) => s.id === kept?.song)?.id;
  return { sound: sound ?? SOUNDS[0].sound, song: song ?? SONGS[0].id };
}

export function keepChoice(choice: Choice): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(choice));
  } catch {
    // Storage is full or blocked. The choice lasts for this race.
  }
}
