"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/row (Standard catalog > Layout > Row).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Row (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Row",
        slug: "row",
        description: "A horizontal flex container. Label and value pair: justify \"spaceBetween\", a Caption left and a Text with fontWeight \"medium\" right. Buttons go in a Row at the bottom of a Card: one variant \"primary\", the others default or \"borderless\".",
        prompt: "Using Rows, show three label and value pairs: Subtotal $120, Shipping $8, Total $128.",
      }}
    />
  );
}
