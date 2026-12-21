// ADDED: https://docs.copilotkit.ai/deepagents/generative-ui/a2ui/fixed-schema imports `catalog` from
// "./a2ui/catalog" but shows no code for the definitions, renderers and catalog steps (FINDINGS.md #8). Built from
// the page's text only: the five components it names, bound props typed with its DynamicStringSchema import, and
// createCatalog(..., { includeBasicCatalog: true }). The card fails with "Catalog not found": left as is.
import { createCatalog, type CatalogDefinitions } from "@copilotkit/a2ui-renderer";
import { DynamicStringSchema } from "@copilotkit/a2ui-renderer"; // Doc: verbatim ("Declare the component definitions")
import { z } from "zod";

const s = (v: unknown) => (typeof v === "string" ? v : ""); // the page's s() helper

const definitions = {
  Title: { description: "The card's heading.", props: z.object({ text: DynamicStringSchema }) },
  Airport: { description: "An airport code.", props: z.object({ code: DynamicStringSchema }) },
  Arrow: { description: "An arrow between two airports.", props: z.object({}) },
  AirlineBadge: { description: "The airline's name.", props: z.object({ name: DynamicStringSchema }) },
  PriceTag: { description: "The price.", props: z.object({ amount: DynamicStringSchema }) },
} satisfies CatalogDefinitions;

export const catalog = createCatalog(
  definitions,
  {
    Title: ({ props }) => <h3 className="font-semibold">{s(props.text)}</h3>,
    Airport: ({ props }) => <span className="text-2xl font-bold">{s(props.code)}</span>,
    Arrow: () => <span className="text-xl">→</span>,
    AirlineBadge: ({ props }) => <span className="rounded border px-2 text-sm">{s(props.name)}</span>,
    PriceTag: ({ props }) => <span className="font-semibold">{s(props.amount)}</span>,
  },
  { includeBasicCatalog: true },
);
