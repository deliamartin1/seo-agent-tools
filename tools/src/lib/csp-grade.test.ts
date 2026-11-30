/**
 * Unit tests for the CSP parser and grader in ./seo-tools.ts (issue #76).
 * Only the pure helpers are exercised here — the analyzer itself is a thin
 * wrapper over these helpers plus the shared fetch layer.
 */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { gradeContentSecurityPolicy, parseContentSecurityPolicy } from "./seo-tools";

describe("parseContentSecurityPolicy", () => {
  it("splits directives and lower-cases their names", () => {
    assert.deepEqual(parseContentSecurityPolicy("default-src 'self'; script-src 'self' https://cdn.example.com"), {
      "default-src": ["'self'"],
      "script-src": ["'self'", "https://cdn.example.com"],
    });
  });

  it("tolerates extra whitespace, empty parts and trailing semicolons", () => {
    assert.deepEqual(parseContentSecurityPolicy("  default-src   'self'  ; ; script-src 'none'; "), {
      "default-src": ["'self'"],
      "script-src": ["'none'"],
    });
  });

  it("returns an empty map for an empty policy", () => {
    assert.deepEqual(parseContentSecurityPolicy(""), {});
  });

  it("merges duplicate directives instead of dropping them", () => {
    assert.deepEqual(parseContentSecurityPolicy("default-src 'self'; default-src https://a.example"), {
      "default-src": ["'self'", "https://a.example"],
    });
  });
});

describe("gradeContentSecurityPolicy", () => {
  const strict = "default-src 'self'; script-src 'self'; object-src 'none'; base-uri 'self'";

  it("passes a strict policy on every graded check", () => {
    const findings = gradeContentSecurityPolicy(strict, true);
    assert.equal(findings.length, 4);
    for (const f of findings) assert.equal(f.status, "pass");
  });

  it("fails a permissive policy on the high-signal weaknesses", () => {
    const findings = gradeContentSecurityPolicy(
      "default-src * 'unsafe-inline' 'unsafe-eval' http://cdn.example.com; object-src *",
      true,
    );
    const byLabel = new Map(findings.map((f) => [f.label, f.status]));
    assert.equal(byLabel.get("CSP: script sources"), "fail");
    assert.equal(byLabel.get("CSP: wildcard sources"), "warn");
    assert.equal(byLabel.get("CSP: object-src and base-uri"), "warn");
    assert.equal(byLabel.get("CSP: no http: sources on HTTPS"), "fail");
  });

  it("falls back to default-src when script-src is absent", () => {
    const findings = gradeContentSecurityPolicy("default-src 'unsafe-inline'; object-src 'none'; base-uri 'self'", true);
    assert.equal(findings.find((f) => f.label === "CSP: script sources")?.status, "fail");
  });

  it("does not flag http: sources on a plain-HTTP page", () => {
    const findings = gradeContentSecurityPolicy(
      "default-src 'self' http://cdn.example.com; object-src 'none'; base-uri 'self'",
      false,
    );
    assert.equal(findings.find((f) => f.label === "CSP: no http: sources on HTTPS")?.status, "pass");
  });

  it("is case-insensitive for directive names, keywords and scheme sources", () => {
    const findings = gradeContentSecurityPolicy(
      "DEFAULT-SRC 'SELF' 'UNSAFE-EVAL'; OBJECT-SRC 'none'; BASE-URI 'self'",
      true,
    );
    assert.equal(findings.find((f) => f.label === "CSP: script sources")?.status, "fail");
  });
});
