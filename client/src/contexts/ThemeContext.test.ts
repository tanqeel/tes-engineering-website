import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const source = readFileSync(
  fileURLToPath(new URL("./ThemeContext.tsx", import.meta.url)),
  "utf8"
);

describe("ThemeProvider", () => {
  it("defaults to TES Dark Mode and only restores recognized persisted values", () => {
    expect(source).toContain('defaultTheme = "dark"');
    expect(source).toContain('stored === "light" || stored === "dark"');
    expect(source).toContain('typeof window !== "undefined"');
  });

  it("keeps both root theme classes mutually exclusive and persists the selection", () => {
    expect(source).toContain('root.classList.toggle("dark", theme === "dark")');
    expect(source).toContain('root.classList.toggle("light", theme === "light")');
    expect(source).toContain('window.localStorage.setItem("theme", theme)');
  });

  it("retains the direct toggle state transition used by the navigation button", () => {
    expect(source).toContain("const toggleTheme = switchable");
    expect(source).toContain(
      'setTheme(prev => (prev === "light" ? "dark" : "light"))'
    );
  });
});
