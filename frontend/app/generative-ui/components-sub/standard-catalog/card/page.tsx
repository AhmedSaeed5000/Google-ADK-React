"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/card (Standard catalog > Layout > Card).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Card (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Card",
        slug: "card",
        description: "A bordered panel, only for an interactive panel (controls, a form, a configurator); tables, charts and text need none. Give it a Title and a Caption. Separate groups with a Divider or the gap, never a nested Card or bordered Box. Variant \"section\": no box; \"outline\": always a box. In markdown mode, without controls it renders as \"section\" unless variant or border is set.",
        prompt: "Using a Card, show a seat configurator: title Team plan, caption $30 per seat per month, a seats slider from 1 to 50, and a primary Choose plan button.",
      }}
    />
  );
}
