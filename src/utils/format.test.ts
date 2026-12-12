import { describe, expect, it } from "vitest";
import { formatMmSs } from "./format";

describe("formatMmSs", () => {
  it("keeps mm:ss under an hour and never goes negative", () => {
    expect(formatMmSs(5 * 60_000)).toBe("05:00");
    expect(formatMmSs(59 * 60_000 + 59_000)).toBe("59:59");
    expect(formatMmSs(-1)).toBe("00:00");
  });

  it("shows hours and days for long codes (KAN-57)", () => {
    expect(formatMmSs(3_600_000)).toBe("1:00:00");
    expect(formatMmSs(5 * 3_600_000 + 3 * 60_000 + 12_000)).toBe("5:03:12");
    expect(formatMmSs(2 * 86_400_000 + 5 * 3_600_000 + 7_000)).toBe("2d 05:00:07");
  });
});
