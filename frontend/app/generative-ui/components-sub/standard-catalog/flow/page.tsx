"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/flow (Standard catalog > Layout > Flow).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Flow (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Flow",
        slug: "flow",
        description: "A masonry-like grid that packs cells of different sizes. Put FlowItem children in it.",
        prompt: "Using a Flow with FlowItems of different sizes, show a photo board: one large item Mountains, and smaller items Lake, Forest, Desert and Coast.",
      }}
    />
  );
}
