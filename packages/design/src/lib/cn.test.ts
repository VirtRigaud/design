import { cn } from "./cn.ts";

describe("cn", () => {
  it("keeps a type step beside a text colour", () => {
    expect(cn("text-label text-ink")).toBe("text-label text-ink");
    expect(cn("text-mono text-muted", "text-ok")).toBe("text-mono text-ok");
  });

  it("lets a later type step win", () => {
    expect(cn("text-label", "text-body")).toBe("text-body");
  });
});
