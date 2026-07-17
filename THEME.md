Act as a Senior Frontend Engineer and Expert UI Designer.
Your task is to code a complete Landing Page on the first attempt.

Generate the final code immediately following these definitions:

## Style

- **Name:** FinTech Plataforma Financeira
- **Type:** Premium, Dark, Trustworthy
- **Keywords:** fintech landing, finance dashboard, charts, security, gold and dark palette, premium, trust, transactions, cards, modern UI
- **Era:** 2020s FinTech
- **Light/Dark:** ✗ No / ✓ Full

## Color Palette

- **Primary:** Gold #FFD700, Dark Grey #1A1A1A, Black #000000
- **Secondary:** White #FFFFFF, Soft Gold #C9A84C, Charcoal #333333

## Visual Effects

Fundo escuro com detalhes em dourado, gráficos minimalistas em SVG, hover com glow sutil (box-shadow), animações de números incrementais, cards com sombra e borda suave.

## AI Visual Direction

fintech landing, finance dashboard, charts, security, gold and dark palette, premium, trust, transactions, cards, modern UI.

## CSS Technical

```css
background: #1A1A1A, color: #FFFFFF, box-shadow: 0 0 15px rgba(255,215,0,0.2), border-radius: 8px, font-family: 'Inter, sans-serif', @keyframes counter-increment, SVG chart elements, gold accent borders.
```

## Design System Variables

```css
--gold: #FFD700, --dark-bg: #1A1A1A, --black: #000000, --white: #FFFFFF, --glow-gold: rgba(255,215,0,0.2), --font-fintech: 'Inter, sans-serif'.
```

## Implementation Checklist

- ☐ Navbar + Hero com números/benefícios, ☐ Metrics + Security, ☐ Testimonials + Pricing, ☐ CTA 'Criar conta', ☐ Meta tags SEO, ☐ Contraste texto/fundo escuro, ☐ Animações de números, ☐ Ícones SVG financeiros.

## Execution Rules

1. Strictly follow the defined visual style.
2. Use high-quality inline SVG icons (Heroicons or Lucide style) — NEVER use emojis as icons.
3. Add `cursor-pointer` and smooth `hover` states (transition-all) on all interactive elements.
4. Required Page Structure:
   - Navbar (Logo + Links + CTA)
   - Hero Section (Impactful Headline + Subtitle + 2 buttons + 3D/Abstract visual element via CSS)
   - Features (3 cards with icons)
   - Testimonials (3 cards)
   - Pricing (3 tiers, highlight the middle one)
   - Final CTA
   - Full Footer with social links, privacy policy, terms of use, contact and SEO links.
5. All text content must be in English.
6. The visual must be CLEARLY distinct — do not create a "default Bootstrap" design. Force the use of the provided design system variables.
7. Use `<style>` tags in the head for custom classes (especially for complex backdrop-filter effects and animations) that Tailwind CDN doesn't cover.
8. Full Responsiveness: Layout must adapt perfectly to Mobile, Tablet and Desktop (vertical stack on mobile).
9. Include basic SEO, Viewport and Open Graph meta tags in `<head>`.
10. Footer must contain: Copyright 2026, Secondary navigation links and Social media icons.
11. Make the creative decisions needed to deliver the complete, functional result now.