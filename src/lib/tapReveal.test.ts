import { describe, expect, it } from "vitest";
import { countTap, isRevealed, NO_TAPS } from "./tapReveal";

const tap = (times: number[]) => times.reduce(countTap, NO_TAPS);

describe("더보기 제목 연속 누르기", () => {
  it("네 번까지는 안 보이고 다섯 번째에 보여요", () => {
    expect(isRevealed(tap([0, 200, 400, 600]))).toBe(false);
    expect(isRevealed(tap([0, 200, 400, 600, 800]))).toBe(true);
  });

  it("간격이 정확히 1초면 이어서 세요", () => {
    expect(isRevealed(tap([0, 1000, 2000, 3000, 4000]))).toBe(true);
  });

  it("1초를 넘게 쉬면 처음부터 다시 세요", () => {
    expect(tap([0, 200, 400, 600, 1601]).count).toBe(1);
  });
});
