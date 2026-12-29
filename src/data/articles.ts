export type ArticleBlock =
  | { type: "heading"; text: string }
  | {
      type: "paragraph";
      text: string;
    }
  | { type: "quote"; text: string }
  | { type: "code"; text: string };

export type Article = {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date?: string;
  time: string;
  image: string;
  imageAlt: string;
  content: ArticleBlock[];
};

export const articles: Article[] = [
  {
    slug: "better-full-stack-applications",
    title: "How to Build Better Full-Stack Applications",
    category: "Development",
    excerpt: "A practical look at architecture, clarity and the decisions that help software grow.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1619410283995-43d9134e7656?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Code editor displaying React source code on a laptop screen",
    content: [
      { type: "heading", text: "Start with the customer’s task" },
      {
        type: "paragraph",
        text: "Strong digital products begin with context. Before choosing a framework, service or architecture, clarify the user need and the business constraint. Technology becomes valuable when it serves that understanding.",
      },
      {
        type: "quote",
        text: "The best technical decision is the one that makes the product clearer, more reliable and easier to evolve.",
      },
      { type: "heading", text: "Make complexity earn its place" },
      {
        type: "paragraph",
        text: "Every layer of abstraction creates a maintenance cost. Build enough structure for the current problem and the most credible next step, but avoid designing for imaginary scale.",
      },
      {
        type: "code",
        text: "// Keep a domain rule independent of the request handler.\nfunction canPublish(book) {\n  return book.status === 'reviewed' && book.authorApproved;\n}",
      },
      { type: "heading", text: "Build for the people after you" },
      {
        type: "paragraph",
        text: "Readable code, concise documentation and predictable patterns are part of the product. They help future teams move quickly and make better decisions with confidence.",
      },
    ],
  },
  {
    slug: "shopify-store-performance",
    title: "5 Things That Make a Shopify Store Slow",
    category: "Shopify",
    excerpt:
      "Five checks for a slow product page, from image sizes to the code that runs when a shopper picks a variant.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1753161618037-e6a8f740fd47?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Online clothing shopping in a laptop-based retail workspace",
    content: [
      { type: "heading", text: "Oversized images" },
      {
        type: "paragraph",
        text: "Open a collection on a phone and inspect the image requests. If a 360-pixel tile downloads the same file as a full-screen zoom view, supply responsive widths through Shopify’s image filters. Reserve the image dimensions to keep the price and buy button in place.",
      },
      { type: "heading", text: "Too many eager downloads" },
      {
        type: "paragraph",
        text: "Keep the lead product image eager. Lazy-load photos below the fold and check that hidden carousel slides aren’t competing with the first visible image.",
      },
      { type: "heading", text: "Unused app scripts" },
      {
        type: "paragraph",
        text: "Look for network requests left behind by apps the store no longer uses. Test a duplicate theme before removing a snippet, then check the cart, discounts and analytics.",
      },
      { type: "heading", text: "Font downloads" },
      {
        type: "paragraph",
        text: "Count the weights actually used on the first screen. A heading, a price and a short description rarely need a dozen font files.",
      },
      { type: "heading", text: "Heavy theme scripts" },
      {
        type: "paragraph",
        text: "Record a performance trace while changing a variant. If a small change rebuilds the entire product section, narrow the update to the price, availability and relevant media. Repeat the test on the same device to compare results.",
      },
    ],
  },
  {
    slug: "building-flexible-shopify-themes",
    title: "Building Shopify Themes That Stay Flexible",
    category: "Shopify",
    excerpt:
      "Structure Liquid sections and settings so merchants can evolve a storefront without losing design consistency.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Retail checkout taking place at a modern ecommerce counter",
    content: [
      { type: "heading", text: "Model sections around merchant decisions" },
      {
        type: "paragraph",
        text: "A useful theme setting represents a real choice a store owner needs to make. Group related controls, give them clear labels and provide defaults that look intentional before any customization. This keeps the editor approachable as a storefront grows.",
      },
      { type: "heading", text: "Keep Liquid components predictable" },
      {
        type: "paragraph",
        text: "Give sections focused responsibilities and reuse small snippets for repeated presentation patterns. Use schema settings for content and appearance, while leaving business rules explicit in Liquid. Predictable boundaries make later changes safer.",
      },
      { type: "heading", text: "Protect the storefront experience" },
      {
        type: "paragraph",
        text: "Check section behavior at narrow widths, with long product names, missing optional content and merchant-selected images. Flexible themes work when those ordinary edge cases are designed into the component rather than patched after launch.",
      },
    ],
  },
  {
    slug: "shopify-customization-without-fragility",
    title: "Customizing Shopify Without Making It Fragile",
    category: "Shopify",
    excerpt:
      "Balance storefront requirements with maintainable Liquid, clear integrations and a safer path for future updates.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Retail team reviewing an online commerce experience on a tablet",
    content: [
      { type: "heading", text: "Start with the platform's extension points" },
      {
        type: "paragraph",
        text: "Before adding custom code, identify whether a theme setting, app block, metafield or documented API already covers the requirement. Using the platform's intended seams reduces upgrade friction and makes ownership clearer.",
      },
      { type: "heading", text: "Keep integrations loosely coupled" },
      {
        type: "paragraph",
        text: "Treat third-party scripts and services as dependencies with performance and failure costs. Load them only where needed, isolate their markup and define what the storefront should do if a service is unavailable.",
      },
      { type: "heading", text: "Document the decisions that matter" },
      {
        type: "paragraph",
        text: "Record why a customization exists, which store data it depends on and how to verify it after a theme update. A short handoff note prevents a small enhancement from becoming an unexplained source of production risk.",
      },
    ],
  },
  {
    slug: "ai-in-modern-web-development",
    title: "Where AI Fits Into Modern Web Development",
    category: "AI",
    excerpt: "A support inbox illustrates how to split decisions between a model, an API and a person.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1770233621425-5d9ee7a0a700?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Abstract artificial intelligence concept rendered within a human head",
    content: [
      { type: "heading", text: "Start with a queue" },
      {
        type: "paragraph",
        text: "Consider a support inbox. Classifying requests by topic can save a team time, even when a human still writes every reply. Compare suggested labels with a small set of tickets the team has already reviewed.",
      },
      { type: "heading", text: "Keep exact decisions in code" },
      {
        type: "paragraph",
        text: "An order API can tell you whether a package shipped. A model can help turn that status into a reply, but the date, tracking number and eligibility for a refund should come from the store.",
      },
      { type: "heading", text: "Make a wrong answer cheap" },
      {
        type: "paragraph",
        text: "Put the suggested reply in an editable draft. Show the order details beside it and keep a path to write a reply when the model times out. Track how often agents rewrite the draft before expanding the feature.",
      },
    ],
  },
  {
    slug: "designing-reliable-llm-features",
    title: "Designing Reliable LLM Features for Web Apps",
    category: "AI",
    excerpt:
      "Patterns for validating model output, handling latency and keeping AI-assisted workflows understandable to users.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Abstract visualization of an artificial intelligence neural network",
    content: [
      { type: "heading", text: "Define the contract around the model" },
      {
        type: "paragraph",
        text: "Treat an LLM response as untrusted input. Ask for a constrained shape, validate it on the server and provide a deliberate fallback when the output is incomplete or does not match the expected schema.",
      },
      { type: "heading", text: "Design for latency and failure" },
      {
        type: "paragraph",
        text: "Model calls can be slower and less predictable than ordinary application logic. Set timeouts, handle rate limits, avoid duplicate requests and show progress in a way that explains what the user is waiting for.",
      },
      { type: "heading", text: "Keep people in control" },
      {
        type: "paragraph",
        text: "Make generated suggestions reviewable before they trigger meaningful actions. Clear boundaries, editable results and useful error states let the model assist a workflow without making the interface feel unpredictable.",
      },
    ],
  },
  {
    slug: "practical-ai-automation-patterns",
    title: "Practical AI Automation for Product Workflows",
    category: "AI",
    excerpt:
      "Use classification, extraction and human review to reduce repetitive work without hiding important decisions behind automation.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Glowing digital network representing machine learning and automation",
    content: [
      { type: "heading", text: "Choose a narrow, measurable task" },
      {
        type: "paragraph",
        text: "A good first automation has clear inputs, a repeatable outcome and a way to measure time saved or errors reduced. Summarization, field extraction and request routing are easier to evaluate than an open-ended assistant.",
      },
      { type: "heading", text: "Route uncertain cases to review" },
      {
        type: "paragraph",
        text: "Not every response should be accepted automatically. Use validation and confidence signals to separate straightforward cases from ambiguous ones, then make human review part of the normal workflow.",
      },
      { type: "heading", text: "Monitor the workflow over time" },
      {
        type: "paragraph",
        text: "Track success, correction rates, latency and service cost while protecting sensitive data. Real usage reveals where prompts, business rules or the underlying process need improvement.",
      },
    ],
  },
  {
    slug: "designing-reliable-apis",
    title: "Designing APIs That Teams Can Rely On",
    category: "Development",
    excerpt: "Simple principles for predictable, secure and maintainable service interfaces.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1506399558188-acca6f8cbf41?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Rows of server racks in a data center",
    content: [
      { type: "heading", text: "Agree on the contract" },
      {
        type: "paragraph",
        text: "Take a create-order endpoint. Write down one valid request, a successful response and what happens when an item sells out. A client needs to distinguish a stock conflict from an invalid address to show the right next step.",
      },
      { type: "heading", text: "Design for a lost response" },
      {
        type: "paragraph",
        text: "A phone can lose its connection after an order has been saved. Give each checkout attempt an idempotency key. On retry, look up the saved result for that user and request so the second tap cannot create another order.",
      },
      { type: "heading", text: "Test the boundary" },
      {
        type: "paragraph",
        text: "Send the same request twice in parallel in an integration test. Verify that only one order exists, the response points to the same order and a reused key with different contents produces an explicit error.",
      },
    ],
  },
  {
    slug: "dotnet-for-modern-products",
    title: ".NET for Modern Digital Products",
    category: ".NET",
    excerpt: "How ASP.NET Core, C# and a database work together when a teacher saves a grade.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1753998943619-b9cd910887e5?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Source code displayed on a computer screen",
    content: [
      { type: "heading", text: "Follow a single feature" },
      {
        type: "paragraph",
        text: "Suppose a teacher enters a grade. An ASP.NET Core endpoint can validate the request, check the teacher’s permissions and pass a small command to the grade service. The interface can stay simple because the server enforces the rules.",
      },
      { type: "heading", text: "Keep the calculation testable" },
      {
        type: "paragraph",
        text: "Put weighting and rounding rules in a C# function that accepts scores. Unit tests can then cover missing grades, retakes and rounding without starting a web server.",
      },
      { type: "heading", text: "Use the database for the right tests" },
      {
        type: "paragraph",
        text: "Run integration tests against the database engine used in production. Check that required relationships, uniqueness rules and concurrent updates work as intended before deploying the migration.",
      },
    ],
  },
  {
    slug: "aspnet-core-api-boundaries",
    title: "Clear API Boundaries with ASP.NET Core",
    category: ".NET",
    excerpt:
      "Organize ASP.NET Core endpoints, validation and application logic so a growing API remains testable and predictable.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Developer writing backend application code at a laptop",
    content: [
      { type: "heading", text: "Keep transport concerns at the edge" },
      {
        type: "paragraph",
        text: "Controllers or endpoint handlers should translate HTTP requests into application calls and map results back to responses. Keeping persistence and business rules outside that boundary makes core behavior easier to test.",
      },
      { type: "heading", text: "Validate inputs before doing work" },
      {
        type: "paragraph",
        text: "Define request shapes explicitly and return consistent validation errors. Clear contracts help API consumers correct requests and prevent malformed data from travelling deep into the application.",
      },
      { type: "heading", text: "Make operational behavior deliberate" },
      {
        type: "paragraph",
        text: "Use structured logs, centralized exception handling and cancellation tokens for long-running operations. These details improve diagnosis and resource use when the API moves beyond local development.",
      },
    ],
  },
  {
    slug: "evolving-dotnet-data-access",
    title: "Evolving Data Access in .NET Applications",
    category: ".NET",
    excerpt:
      "A balanced approach to persistence boundaries, Entity Framework Core and database changes as an application grows.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Close view of a developer's code editor and programming workspace",
    content: [
      { type: "heading", text: "Keep persistence behind application needs" },
      {
        type: "paragraph",
        text: "Expose queries and commands that describe what the application needs instead of leaking database details through every layer. This keeps data access focused while allowing EF Core to handle routine mapping and tracking.",
      },
      { type: "heading", text: "Treat migrations as reviewed changes" },
      {
        type: "paragraph",
        text: "Schema migrations affect real data and deserve the same review as application code. Check generated SQL, consider the size of existing tables and plan deployment order when a change cannot be applied atomically.",
      },
      { type: "heading", text: "Optimize after measuring" },
      {
        type: "paragraph",
        text: "Inspect query counts, execution plans and response timings before introducing caching or more complex data patterns. Small, measured changes are easier to validate than broad optimizations based on assumptions.",
      },
    ],
  },
  {
    slug: "cloud-ready-from-day-one",
    title: "Thinking Cloud-Ready From Day One",
    category: "Cloud",
    excerpt: "Building for operational clarity without over-engineering the first release.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1777047023536-8e47688b77f9?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Earth and cloud formations seen from space",
    content: [
      { type: "heading", text: "Make a fresh start routine" },
      {
        type: "paragraph",
        text: "Try starting the app in an empty environment. Document required settings, run migrations and verify a health endpoint. That rehearsal catches dependencies on a developer’s machine before a release.",
      },
      { type: "heading", text: "Separate files from the server" },
      {
        type: "paragraph",
        text: "A replacement instance can lose its local files. Keep user uploads in durable storage and save references in the database. Then restart the app and confirm the same files are still available.",
      },
      { type: "heading", text: "Practice recovery" },
      {
        type: "paragraph",
        text: "Deploy a known build, trigger a test failure and follow the logs from the request to the failing service. Practice rolling back and check that the previous build can still read the updated schema.",
      },
    ],
  },
  {
    slug: "deployment-readiness-for-web-apps",
    title: "Deployment Readiness for Modern Web Apps",
    category: "Cloud",
    excerpt:
      "A practical checklist for configuration, health checks and release visibility before a web application reaches production.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Digital view of Earth connected by global data networks",
    content: [
      { type: "heading", text: "Separate configuration from the build" },
      {
        type: "paragraph",
        text: "Keep environment-specific values outside the application bundle and define required settings clearly. This lets the same artifact move through environments without baking secrets or deployment assumptions into source code.",
      },
      { type: "heading", text: "Make health visible" },
      {
        type: "paragraph",
        text: "A useful health check distinguishes whether the application can serve traffic from whether a dependency is degraded. Pair checks with structured logs and basic request metrics so failures have context.",
      },
      { type: "heading", text: "Plan the release and rollback" },
      {
        type: "paragraph",
        text: "Use repeatable builds, review database changes and know how to return to a healthy release. A small deployment checklist reduces avoidable surprises without turning a simple project into an elaborate platform exercise.",
      },
    ],
  },
  {
    slug: "scaling-cloud-services-gradually",
    title: "Scaling Cloud Services Without Overbuilding",
    category: "Cloud",
    excerpt:
      "Use measured traffic, service limits and operational signals to decide when a cloud application actually needs more infrastructure.",
    time: "1 min read",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1440&q=80",
    imageAlt: "Cloud infrastructure represented by a connected server network",
    content: [
      { type: "heading", text: "Start with the workload you have" },
      {
        type: "paragraph",
        text: "Measure request volume, latency, error rates and resource use before selecting a scaling strategy. A clear baseline shows whether the constraint is compute, database access, external services or inefficient application work.",
      },
      { type: "heading", text: "Scale the constrained part first" },
      {
        type: "paragraph",
        text: "Horizontal application instances do not solve every bottleneck. Review connection pools, background queues, database indexes and third-party limits before adding infrastructure that increases cost without improving the user experience.",
      },
      { type: "heading", text: "Keep cost and reliability observable" },
      {
        type: "paragraph",
        text: "Set budgets and alerts alongside service health indicators. Gradual changes tied to real signals make it easier to understand both their reliability benefit and their operating cost.",
      },
    ],
  },
];
