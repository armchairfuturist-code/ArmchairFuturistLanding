import { describe, it, expect } from "vitest";
import { NextRequest } from "next/server";
import { middleware } from "@/middleware";

describe("HTTPS redirect middleware", () => {
  it("redirects http production requests to https with 308", () => {
    const req = new NextRequest("http://example.com/about?x=1", {
      headers: { "x-forwarded-proto": "http" },
    });
    const res = middleware(req);
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://example.com/about?x=1");
  });

  it("passes https requests through", () => {
    const req = new NextRequest("https://example.com/about", {
      headers: { "x-forwarded-proto": "https" },
    });
    expect(middleware(req).status).toBe(200);
  });

  it("passes localhost http requests through for dev and audits", () => {
    const req = new NextRequest("http://localhost:9104/about");
    expect(middleware(req).status).toBe(200);
  });
});
