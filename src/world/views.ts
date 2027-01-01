/** The three places a race is watched from. */
export const VIEWS = ['Chase', 'Side', 'Sky'] as const;
export type View = (typeof VIEWS)[number];
