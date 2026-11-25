/* Every video plays in rounds: first frame as a still, then after a random pause play once,
   back to the still, wait a random while, repeat. Random waits keep videos out of sync,
   so several on screen never start or move at the same time.
   To keep one looping without pauses, add its media key to NO_CYCLE. */
const NO_CYCLE = new Set<string>(['ksc-cover.mp4', 'csob-cover.mp4']);   // KSC rain and the ČSOB logo flicker loop nonstop
export const CYCLE = { has: (k: string) => /\.(mp4|webm)$/i.test(k) && !NO_CYCLE.has(k) };
/* First start after the video comes on screen, then the pause between rounds (ms). */
export const FIRST_WAIT: [number, number] = [1500, 7000];
export const ROUND_GAP: [number, number] = [4000, 9000];
/* Videos that should start almost right away when they come on screen. */
export const QUICK_START = new Set<string>(['helmut-cover.mp4']);
export const QUICK_WAIT: [number, number] = [200, 700];
