import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import ConsentBanner, {
  CONSENT_STORAGE_KEY,
} from "../ConsentBanner";

// jsdom runs on an opaque origin here, so window.localStorage is undefined.
const store = new Map<string, string>();
Object.defineProperty(window, "localStorage", {
  configurable: true,
  value: {
    getItem: (k: string) => store.get(k) ?? null,
    setItem: (k: string, v: string) => void store.set(k, String(v)),
    clear: () => store.clear(),
  },
});

describe("ConsentBanner", () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it("shows banner when no choice stored and accepts", () => {
    render(<ConsentBanner />);
    fireEvent.click(
      screen.getByRole("button", { name: /accept analytics/i }),
    );
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe("accepted");
    expect(screen.queryByRole("region", { name: /cookie consent/i })).toBeNull();
  });

  it("stores declined choice", () => {
    render(<ConsentBanner />);
    fireEvent.click(screen.getByRole("button", { name: /^decline$/i }));
    expect(window.localStorage.getItem(CONSENT_STORAGE_KEY)).toBe("declined");
  });

  it("stays hidden when analytics disabled", () => {
    render(<ConsentBanner enabled={false} />);
    expect(screen.queryByRole("region", { name: /cookie consent/i })).toBeNull();
  });

  it("stays hidden when choice already stored", () => {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, "declined");
    render(<ConsentBanner />);
    expect(screen.queryByRole("region", { name: /cookie consent/i })).toBeNull();
  });
});
