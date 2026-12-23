"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/divider (Standard catalog > Layout > Divider).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Divider (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Divider",
        slug: "divider",
        description: "A line between two groups: horizontal, or vertical with axis \"vertical\" in a Row.",
        prompt: "Show two groups separated by a Divider: first the title Account with the text Signed in as alex, then the title Billing with the text Next invoice on May 1.",
      }}
    />
  );
}
