import {Easing, interpolate, random} from 'remotion';

export const ease = Easing.bezier(0.38, 0, 0.23, 1);

export function between(frame: number, start: number, end: number, from = 0, to = 1) {
  return interpolate(frame, [start, end], [from, to], {
    easing: ease,
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}

export function seeded(key: string, min = 0, max = 1) {
  return min + (max - min) * random('forty-years/' + key);
}

export function zoomAt(scale: number, cx = 526, cy = 292) {
  return `translate(${cx} ${cy}) scale(${scale}) translate(${-cx} ${-cy})`;
}
