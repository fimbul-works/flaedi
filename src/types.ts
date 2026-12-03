/**
 * A function that returns the current animation progress between 0...1.
 *
 * @param deltaMs - The time elapsed since the last frame in milliseconds.
 * @returns The current animation progress.
 */
export type AnimationFunction = (deltaMs: number) => number;
