// Doc: generative-ui/a2ui/styling, src/app/layout.tsx: `import "@/a2ui/theme.css";`, verbatim.
// CHANGED: a route layout instead of the root layout, so only this route gets the theme.
import "@/a2ui/theme.css";

export default function StylingLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
