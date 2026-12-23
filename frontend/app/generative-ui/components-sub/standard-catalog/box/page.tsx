"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/box (Standard catalog > Layout > Box).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Box (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Box",
        slug: "box",
        description: "A flex container. It stacks its children in a column (direction \"row\" puts them in a row). Use it to group children with gap, padding, border, radius or background.",
        prompt: "Using a Box with a border, rounded corners and padding, show the order summary: title Order #1042, text Shipped on Monday, caption Arrives Thursday.",
      }}
    />
  );
}
