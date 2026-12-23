"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/tabs (Standard catalog > Layout > Tabs).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Tabs (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Tabs",
        slug: "tabs",
        description: "Tabs that show one panel at a time. Each tab has a title and the id of its panel component: \"tabs\":[{\"title\":\"Specs\",\"child\":\"specs\"}].",
        prompt: "Using Tabs, show three panels for a laptop: Overview (Light and fast), Specs (16 GB RAM, 1 TB SSD), Reviews (4.6 out of 5).",
      }}
    />
  );
}
