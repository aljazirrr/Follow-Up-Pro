import { describe, it, expect } from "vitest";
import { getIndustryConfig } from "@/lib/industry-defaults-nl";

const TYPES = ["QUOTE_FOLLOW_UP", "CONFIRMATION", "REVIEW_REQUEST", "REACTIVATION"];
const INDUSTRIES = ["INSTALLER", "DETAILER", "SALON", "REPAIR", "OTHER", "METAL"];

describe("getIndustryConfig", () => {
  it("returns a config with all four template types for every industry and locale", () => {
    for (const locale of ["nl", "en"] as const) {
      for (const industry of INDUSTRIES) {
        const config = getIndustryConfig(industry, locale);
        expect(config, `${industry}/${locale}`).toBeDefined();
        const types = config!.templates.map((t) => t.type).sort();
        expect(types).toEqual([...TYPES].sort());
      }
    }
  });

  it("returns Dutch text for nl", () => {
    for (const industry of INDUSTRIES) {
      const config = getIndustryConfig(industry, "nl");
      const quote = config!.templates.find((t) => t.type === "QUOTE_FOLLOW_UP");
      expect(quote!.body).toContain("Beste {{customer_name}}");
    }
  });

  it("keeps the placeholders used by the template renderer", () => {
    const config = getIndustryConfig("METAL", "nl");
    const all = config!.templates.map((t) => t.subject + t.body).join("\n");
    expect(all).toContain("{{customer_name}}");
    expect(all).toContain("{{job_title}}");
    expect(all).toContain("{{owner_name}}");
  });

  it("returns undefined for unknown industries", () => {
    expect(getIndustryConfig("UNKNOWN", "nl")).toBeUndefined();
  });
});
