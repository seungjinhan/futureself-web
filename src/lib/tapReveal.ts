// 웹판에서 숨긴 관리자 타일을 보이는 연속 누르기예요. 화면을 감추는 용도일 뿐, 권한은 로그인과 보안 규칙이 지켜요.
const NEEDED = 5;
const MAX_GAP_MS = 1000;

export interface Taps {
  count: number;
  /** 마지막으로 누른 시각(ms)이에요. */
  at: number;
}

export const NO_TAPS: Taps = { count: 0, at: 0 };

export function countTap(prev: Taps, now: number): Taps {
  return { count: prev.count > 0 && now - prev.at <= MAX_GAP_MS ? prev.count + 1 : 1, at: now };
}

export function isRevealed(taps: Taps): boolean {
  return taps.count >= NEEDED;
}
