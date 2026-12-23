"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/grid (Standard catalog > Layout > Grid).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Grid (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Grid",
        slug: "grid",
        description: "A CSS grid container. On a narrow screen, its columns collapse towards one column.",
        prompt: "Using a Grid with two columns, show four stats: Revenue $12k, Users 1,240, Orders 318, Refunds 4.",
      }}
    />
  );
}
