import { describe, expect, it } from "vitest";
import {
  contacts,
  content,
  destinations,
  links,
  projectIds,
  projectImages,
  projectLinks,
  projectTools,
  tools,
} from "../src/content";

// Structural signature of a value: object keys and array lengths, ignoring text.
function shape(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shape);
  if (value !== null && typeof value === "object") {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, shape((value as Record<string, unknown>)[key])]),
    );
  }
  return typeof value;
}

describe("bilingual content", () => {
  it("es and en expose exactly the same keys and array lengths", () => {
    expect(shape(content.en)).toEqual(shape(content.es));
  });

  it("has no empty strings in either language", () => {
    const blanks: string[] = [];
    const walk = (value: unknown, path: string) => {
      if (typeof value === "string" && value.trim() === "") blanks.push(path);
      else if (Array.isArray(value)) value.forEach((v, i) => walk(v, `${path}[${i}]`));
      else if (value && typeof value === "object")
        Object.entries(value).forEach(([k, v]) => walk(v, `${path}.${k}`));
    };
    walk(content.es, "es");
    walk(content.en, "en");
    expect(blanks).toEqual([]);
  });
});

describe("projects data", () => {
  it("keeps destinations, ids and images aligned", () => {
    expect(destinations).toHaveLength(projectIds.length);
    expect(projectImages).toHaveLength(destinations.length);
    expect(new Set(projectIds).size).toBe(projectIds.length);
  });

  it("has tools, links and images for every secondary project", () => {
    expect(projectTools).toHaveLength(destinations.length - 1);
    expect(projectLinks).toHaveLength(destinations.length - 1);
    projectTools.forEach((tools) => expect(tools.length).toBeGreaterThan(0));
    projectLinks.forEach((links) => expect(links.length).toBeGreaterThan(0));
  });
});

describe("links", () => {
  it("uses only absolute http(s) or mailto URLs", () => {
    const all = [...links, ...contacts.map(([, href]) => href), ...projectLinks.flat()];
    for (const href of all) {
      expect(href).toMatch(/^(https:\/\/|mailto:)/);
      if (href.startsWith("https://")) expect(() => new URL(href)).not.toThrow();
    }
  });

  it("does not link to figma or placeholder domains", () => {
    const all = links.join(" ") + projectLinks.flat().join(" ");
    expect(all).not.toMatch(/figma|example\.|localhost|127\.0\.0\.1/i);
  });

  it("declares a non-empty stack for trino", () => {
    expect(tools.length).toBeGreaterThan(0);
  });
});
