@import url("https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=JetBrains+Mono:wght@100;300;400;500;700&display=swap");
@import "tailwindcss";

@theme {
  --font-sans: "Space Grotesk", ui-sans-serif, system-ui, sans-serif;
  --font-mono: "JetBrains Mono", ui-monospace, SFMono-Regular, monospace;
  --font-serif: "Space Grotesk", ui-serif, Georgia, serif;

  --color-brand-accent: #00ff41;
  --color-bg-dark: #000000;
  --color-card-bg: #030a05;
  --color-border-subtle: #0b2011;
  --color-text-body: #6a8f73;
  --color-text-heading: #e0ffe9;
}

@layer base {
  body {
    background-color: var(--color-bg-dark);
    color: var(--color-text-body);
    font-family: var(--font-sans);
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  ::selection {
    background-color: var(--color-brand-accent);
    color: #000;
  }
}

@layer utilities {
  .text-stroke {
    -webkit-text-stroke: 1px var(--color-border-subtle);
  }
  .text-stroke-0 {
    -webkit-text-stroke: 0px transparent;
  }
}

@media (pointer: fine) {
  body.hide-native-cursor,
  body.hide-native-cursor a,
  body.hide-native-cursor button,
  body.hide-native-cursor input,
  body.hide-native-cursor textarea,
  body.hide-native-cursor [role="button"],
  body.hide-native-cursor select {
    cursor: none !important;
  }
}

/* Minimal structural dot grid or vertical lines */
.bg-grid-pattern {
  background-image:
    linear-gradient(to right, var(--color-border-subtle) 1px, transparent 1px),
    linear-gradient(to bottom, var(--color-border-subtle) 1px, transparent 1px);
  background-size: 50px 50px;
}
