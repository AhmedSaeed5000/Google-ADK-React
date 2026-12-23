"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/column (Standard catalog > Layout > Column).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Column (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Column",
        slug: "column",
        description: "A vertical flex container. Its default gap already separates sections, so do not add padding, background or a Spacer for space.",
        prompt: "Using a Column, stack three sections vertically: Plan (Write the spec), Build (Ship the feature), Review (Check the metrics).",
      }}
    />
  );
}
