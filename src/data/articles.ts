export interface Article {
  slug: string;
  title: string;
  date: string;
  readTime: string;
  category: string;
  featured: boolean;
  excerpt: string;
  content: string;
}

export const ARTICLES: Article[] = [
  {
    slug: "server-components-death-of-spas",
    title: "Server Components & The Death of SPAs",
    date: "OCT 2024",
    readTime: "8 MIN",
    category: "ARCHITECTURE",
    featured: true,
    excerpt:
      "How React Server Components fundamentally change our mental model of the client-server boundary — and what it means for the SPA frameworks we built careers on.",
    content: `React Server Components aren't a feature. They're a paradigm shift.

When we first adopted single-page applications, we made a bargain: give us full control of the UI layer, and we'll handle the complexity of hydration, state management, and client-side routing ourselves. For a decade, that bargain held.

RSC breaks the bargain — and replaces it with something better.

## The Mental Model Shift

The core insight is deceptively simple: not every component needs to be interactive. A product description, a blog post, a navigation menu — these are fundamentally documents, not applications. Rendering them on the server, sending HTML, and never hydrating them means:

- Zero JavaScript sent for those components
- Instant interaction (no hydration delay)
- Direct database access without an API layer

The benchmark numbers are compelling, but the architectural implications are more interesting.

## What Dies With SPAs

The classic SPA mental model assumed a clear boundary: server handles data, client handles UI. RSC dissolves that boundary. Your component can \`await db.query()\` directly. No API route. No fetch. No loading state for data that was always server-side.

This eliminates entire categories of code: data fetching hooks, loading skeletons for initial data, API routes that only exist to serve your own frontend.

## What Survives

Client components aren't going away. Anything with \`useState\`, \`useEffect\`, event handlers, or browser APIs remains a client component. The key is that RSC gives you granular control — you can surgically make only the interactive parts client-side.

The resulting architecture is a tree of server components with islands of interactivity. Smaller JavaScript bundles. Better performance. Clearer separation of concerns.

## The Migration Reality

The hard part isn't understanding RSC — it's migrating existing codebases. Libraries built for client-side rendering need adapters. Patterns that were idiomatic (useEffect for data fetching) become anti-patterns. Teams need time to develop new instincts.

But the destination is worth the journey. Applications that feel fast because they actually are — not because we've optimized the illusion of speed.

The SPA isn't dead. It's specialized. And that's exactly right.`,
  },
  {
    slug: "micro-frontends-nextjs-multi-zones",
    title: "Micro-frontends with Next.js Multi-zones",
    date: "SEP 2024",
    readTime: "12 MIN",
    category: "ENGINEERING",
    featured: false,
    excerpt:
      "Multi-zone architecture lets independent Next.js applications stitch together into a single coherent product. Here's how to make it work at scale.",
    content: `Micro-frontends solve a real organizational problem: multiple teams, one product.

The idea is straightforward — split a large frontend application into independently deployable pieces, owned by different teams, stitched together at the edges. In practice, the devil is in the stitching.

Next.js Multi-zones is the cleanest implementation I've worked with.

## The Setup

Each zone is a complete Next.js application. They share a domain via reverse proxy (Vercel handles this natively, but nginx works fine). One zone is the "host" — it owns the root path and proxies others.

\`\`\`
app.com/          → Zone A (marketing)
app.com/dashboard → Zone B (product)
app.com/docs      → Zone C (documentation)
\`\`\`

Each zone deploys independently. Zone B can ship without touching A or C.

## Where It Gets Hard

**Shared state.** JWT tokens stored in Zone A's cookies need to be readable by Zone B. Use \`httpOnly\` cookies scoped to the root domain — they propagate to all zones automatically.

**Shared components.** Don't vendor-copy. Publish to an internal package registry (GitHub Packages works). Pin versions explicitly — a breaking change in a shared button component can silently break every zone.

**Navigation.** Zone transitions involve a real page load. \`<Link>\` in Next.js won't client-navigate across zone boundaries — it'll do a hard navigation. Document this for your team or you'll spend a week debugging "why is my router state lost."

## The Tradeoffs

The organizational benefits are real: teams deploy independently, own their stack, move at their own pace. The technical costs are also real: you lose client-side transitions between zones, shared state is harder, and you need a mature internal packaging strategy.

For large orgs with 5+ teams working on a single product, it's the right tradeoff. For a 10-person startup, it's almost certainly premature.

Know which problem you're solving before you reach for this architecture.`,
  },
  {
    slug: "framer-motion-fluid-state-transitions",
    title: "Framer Motion: Architecting Fluid State Transitions",
    date: "AUG 2024",
    readTime: "6 MIN",
    category: "UI/UX",
    featured: false,
    excerpt:
      "The gap between animations that feel engineered and animations that feel decorative comes down to one thing: treating motion as a communication layer, not a visual effect.",
    content: `Most animations I see in production UIs are decorative. They add motion but don't add meaning.

Fluid animations do the opposite. They communicate state changes, guide attention, and make interfaces feel predictable. The difference isn't the quality of the easing curves — it's the intent behind the motion.

## Motion as Communication

Every animation should answer a question the user has: "Did that submit?" "Is this loading?" "Where did that modal come from?"

Framer Motion's variant system is designed for this. Instead of animating individual properties imperatively, you define named states and let the library handle transitions:

\`\`\`jsx
const variants = {
  idle: { scale: 1, opacity: 1 },
  loading: { scale: 0.98, opacity: 0.7 },
  success: { scale: 1.02, opacity: 1, borderColor: "#22c55e" }
}
\`\`\`

The component doesn't animate — it transitions between states. This is a meaningful difference in how you think about UI.

## The Physics of Weight

Digital interfaces have no physical weight, which is exactly why they often feel fake. Introducing spring physics fixes this.

\`\`\`jsx
transition={{ type: "spring", stiffness: 400, damping: 30 }}
\`\`\`

High stiffness + appropriate damping creates a snappy, weighted feel. Low stiffness creates slow, elastic motion. Adjust for the size and importance of what's moving: small elements should feel light and quick, large ones should have more inertia.

## AnimatePresence and Exit

The most commonly forgotten part of fluid transitions is the exit. Elements that simply disappear break the spatial model — users lose track of where things went.

\`AnimatePresence\` solves this by keeping components in the DOM until their exit animation completes:

\`\`\`jsx
<AnimatePresence mode="wait">
  {isOpen && <Modal key="modal" exit={{ opacity: 0, y: 20 }} />}
</AnimatePresence>
\`\`\`

The \`mode="wait"\` ensures the entering component waits for the exiting one to finish — critical for route transitions where two pages shouldn't render simultaneously.

## What to Avoid

Don't animate everything. The more you animate, the less any single animation communicates. Reserve motion for state changes that matter: page transitions, modal open/close, important data updates.

Motion is a scarce resource. Spend it where it earns attention, not where it demands it.`,
  },
  {
    slug: "edge-compute-ecommerce",
    title: "Edge Compute Strategies for E-Commerce",
    date: "JUL 2024",
    readTime: "10 MIN",
    category: "PERFORMANCE",
    featured: false,
    excerpt:
      "A 300ms reduction in TTFB on an e-commerce site can mean a measurable lift in conversion. Here's how to architect for the edge without sacrificing flexibility.",
    content: `E-commerce performance is directly correlated with revenue. The numbers are consistent across studies: every 100ms of added latency costs conversions.

Edge compute is the most impactful lever we have in 2024. Here's how to use it correctly.

## What Actually Runs at the Edge

The edge runtime is a constrained environment. No Node.js APIs, no filesystem access, limited CPU time. What it excels at: request routing, lightweight transformations, personalization decisions, A/B test splits, and cache management.

What shouldn't run at the edge: complex database queries, heavy computation, anything that needs a long-running process.

## The Caching Architecture

The key insight for e-commerce is that most of your pages are almost-static. Product pages don't change minute-to-minute. Category pages are stable. Only cart state, pricing (after auth), and inventory signals need to be dynamic.

The pattern that works:

1. Cache the page skeleton at the edge (stale-while-revalidate, 60s TTL)
2. Serve immediately from cache for every user
3. Hydrate dynamic sections (cart count, personalized recommendations) from the client after load

This gives you sub-100ms TTFB globally while keeping dynamic content accurate.

## Dynamic Pricing at the Edge

If you have user-specific pricing (B2B, regional, loyalty tiers), you can't cache the full page. But you can still leverage the edge.

The approach: cache the page with placeholder pricing tokens. At the edge, intercept the response, replace tokens with user-specific values from a low-latency data store (Redis at the edge, Cloudflare KV, or Vercel's Edge Config). The user gets personalized pricing at edge speed.

## Measuring What Matters

Track TTFB by region, not as a global average. A 50ms TTFB in the US with a 900ms TTFB in Southeast Asia is a problem — it just doesn't show up in the averages.

Segment your conversion data the same way. The performance-revenue correlation only becomes actionable when you can attribute it geographically.

Edge compute isn't magic. But applied correctly, it's the highest-leverage infrastructure investment you can make for a global e-commerce product.`,
  },
];
