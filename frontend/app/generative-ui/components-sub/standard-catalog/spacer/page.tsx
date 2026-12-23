"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/spacer (Standard catalog > Layout > Spacer).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Spacer (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Spacer",
        slug: "spacer",
        description: "Flexible empty space. You almost never need it: use the default gap.",
        prompt: "Using a Row with a Spacer between them, show the text Invoice #88 on the left and the badge Paid pushed to the far right.",
      }}
    />
  );
}
