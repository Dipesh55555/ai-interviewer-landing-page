# [AI Interviewer Landing Page](https://ai-interviewer-landing-page-blush.vercel.app/#faq)

An animated landing page with a scroll-driven walkthrough of a simulated AI coding interview.

## My contribution

I built the scroll-driven product walkthrough and added animations for typed input, code reveals, and chat messages. On desktop, the interview workspace stays pinned while visitors scroll through an AI conversation, a tab switch that triggers an integrity warning, and an adaptive follow-up. The walkthrough then moves into a performance report and session replay preview.

## How it works

- **Scroll controls the timeline.** [GSAP ScrollTrigger](src/components/tabs-animation/useScrollAnimationHook.js) ties animation progress to native scrolling without snapping between scenes. A single timeline coordinates the editor, chat, browser tabs, overlays, and shifting green gradients.
- **Content appears as it enters the viewport.** `IntersectionObserver` triggers staggered [code reveals](src/components/tabs-animation/code-editor/CodeEditor.jsx) and one-time [section reveals](src/hooks/useScrollAnimations.js).
- **Smaller screens get a lighter demo.** Below 1024px, visitors see a static editor preview and [selectable feature videos](src/components/FeaturesSection.jsx) in place of the pinned walkthrough. The video tabs advance once the section enters view and show their timing with a progress bar.

**Stack** · React, Vite, GSAP, ScrollTrigger, CSS, and IntersectionObserver.

## Requirements

- Node.js 26
- Yarn 1.22.22

## Local development

```bash
yarn install --frozen-lockfile
yarn dev
```

## Build

```bash
yarn lint
yarn build
```
