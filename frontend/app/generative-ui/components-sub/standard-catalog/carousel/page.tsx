"use client";
// Doc: google-adk/generative-ui/components/standard-catalog/carousel (Standard catalog > Layout > Carousel).
// ADDED: the page publishes no code; this renders the doc's standardUI provider with a chat on the
// built-in agent and a prompt that asks for a Carousel (_shared/StandardCatalogComponentPage.tsx).
import { StandardCatalogComponentPage } from "../_shared/StandardCatalogComponentPage";

export default function Page() {
  return (
    <StandardCatalogComponentPage
      component={{
        name: "Carousel",
        slug: "carousel",
        description: "A horizontally scrolling row that snaps to its CarouselItem or CarouselMediaItem children, with arrows. Bind activeIndex to read or set the slide in view.",
        prompt: "Using a Carousel with arrows, show six slides, one per city, each with the city as a title and a short line of text: Paris (City of light), Tokyo (Neon and temples), New York (The city that never sleeps), Rome (The eternal city), Sydney (Harbour and beaches), Cairo (Pyramids and the Nile).",
      }}
    />
  );
}
