// Mock comparison data for demo purposes when OpenAI API is unavailable
export function getMockComparison(optionA: string, optionB: string, constraints: any[]) {
  // Detect comparison type
  const isCloud = /lambda|ec2|serverless|compute/i.test(optionA + optionB);
  const isDatabase = /postgres|mongo|sql|nosql|database/i.test(optionA + optionB);
  const isFrontend = /react|next|vue|angular|frontend/i.test(optionA + optionB);

  if (isCloud) {
    return {
      options: [
        {
          name: optionA,
          overallScore: 8.5,
          breakdown: {
            "Cost Efficiency": 10,
            "Execution Duration": 6,
            "Auto-scaling": 9,
            "Maintenance Overhead": 10,
          },
          strengths: "Extremely cost-effective for intermittent workloads. Automatic scaling from zero to thousands of requests. Zero maintenance overhead—no servers to patch or manage.",
          weaknesses: "Cold starts can add 200-500ms latency. Hard 15-minute execution timeout limit. Limited control over underlying infrastructure.",
          tradeoffs: "You gain effortless scaling and pay-per-use pricing, but lose the ability to run long tasks and may experience occasional cold start delays.",
        },
        {
          name: optionB,
          overallScore: 7.3,
          breakdown: {
            "Cost Efficiency": 6,
            "Execution Duration": 10,
            "Auto-scaling": 7,
            "Maintenance Overhead": 4,
          },
          strengths: "Full control over the server environment. No execution time limits—perfect for long-running tasks. Predictable, consistent performance with no cold starts.",
          weaknesses: "Always-on costs even during idle periods. Requires OS maintenance, security patches, and monitoring. Manual scaling configuration needed.",
          tradeoffs: "You gain complete control and unlimited execution time, but pay for constant uptime and must handle all server management yourself.",
        },
      ],
      recommendation: `${optionA} wins for this low-to-moderate traffic scenario with intermittent usage patterns (Score: 8.5 vs 7.3)`,
      breakeven: `If your tasks regularly exceed 10 minutes or you need 24/7 high CPU utilization, ${optionB} becomes more cost-effective. At ~2M+ requests/month with heavy compute, ${optionB} pricing advantage kicks in.`,
      analysis: `Key Decision Factors:\n\n1. **Traffic Pattern**: For bursty, unpredictable loads, ${optionA}'s auto-scaling from zero is unbeatable.\n2. **Task Duration**: If you need >15 min execution, ${optionB} is your only option.\n3. **Cost Optimization**: ${optionA} is cheaper until you hit sustained high utilization (>50% 24/7).\n4. **Developer Experience**: ${optionA} eliminates DevOps overhead, ${optionB} requires infrastructure expertise.`,
      _isMockData: true,
    };
  }

  if (isDatabase) {
    return {
      options: [
        {
          name: optionA,
          overallScore: 8.7,
          breakdown: {
            "Schema Flexibility": 4,
            "Data Consistency": 10,
            "Query Complexity": 9,
            "Horizontal Scaling": 6,
          },
          strengths: "ACID compliance ensures data integrity for critical transactions. Powerful JOIN queries for complex relational data. Mature ecosystem with excellent tooling and ORMs.",
          weaknesses: "Rigid schema requires migrations for structural changes. Vertical scaling is easier than horizontal. Can become bottleneck at massive scale.",
          tradeoffs: "You gain rock-solid data consistency and powerful relational queries, but sacrifice schema flexibility and face more complex horizontal scaling.",
        },
        {
          name: optionB,
          overallScore: 7.8,
          breakdown: {
            "Schema Flexibility": 10,
            "Data Consistency": 6,
            "Query Complexity": 7,
            "Horizontal Scaling": 9,
          },
          strengths: "Flexible schema allows rapid iteration without migrations. Natural horizontal sharding for massive scale. Great for hierarchical and nested data structures.",
          weaknesses: "Eventual consistency can lead to data anomalies. Weaker transaction support across documents. JOIN-like operations are less efficient.",
          tradeoffs: "You gain schema flexibility and easier horizontal scaling, but risk data consistency issues and must carefully design to avoid complex queries.",
        },
      ],
      recommendation: `${optionA} wins for this use case requiring strong data integrity (Score: 8.7 vs 7.8)`,
      breakeven: `If your schema changes frequently (weekly) or you need to scale beyond 10M+ records with high write throughput, ${optionB}'s flexibility and sharding become critical.`,
      analysis: `Key Decision Factors:\n\n1. **Data Structure**: Fixed relationships (orders, users, payments) favor ${optionA}. Rapidly evolving data (user profiles, logs) favor ${optionB}.\n2. **Consistency Needs**: Financial/critical data needs ${optionA}'s ACID. Social feeds/analytics can tolerate ${optionB}'s eventual consistency.\n3. **Scale Pattern**: ${optionA} scales vertically well up to ~1M records. ${optionB} shines when horizontal sharding is needed.\n4. **Team Expertise**: ${optionA} has a gentler learning curve for developers familiar with SQL.`,
      _isMockData: true,
    };
  }

  if (isFrontend) {
    return {
      options: [
        {
          name: optionA,
          overallScore: 7.5,
          breakdown: {
            "SEO Requirements": 4,
            "Learning Curve": 8,
            "Performance": 7,
            "Deployment Complexity": 9,
          },
          strengths: "Pure client-side rendering keeps architecture simple. Easier learning curve for beginners. Deploy anywhere (CDN, static hosting). Massive ecosystem and community.",
          weaknesses: "Poor SEO without server-side rendering workarounds. Slower initial page load (download + parse + render). Not ideal for content-heavy sites.",
          tradeoffs: "You gain simplicity and flexibility in hosting, but sacrifice out-of-the-box SEO and fast first contentful paint for public-facing pages.",
        },
        {
          name: optionB,
          overallScore: 8.9,
          breakdown: {
            "SEO Requirements": 10,
            "Learning Curve": 6,
            "Performance": 10,
            "Deployment Complexity": 6,
          },
          strengths: "Server-side rendering delivers instant SEO and blazing-fast initial loads. Built-in routing, API routes, and image optimization. Automatic code splitting per page.",
          weaknesses: "Steeper learning curve (server concepts, routing conventions). Best deployed on Vercel or Node.js servers. More complex setup than pure client-side.",
          tradeoffs: "You gain world-class SEO and performance, but add deployment complexity and must learn server-side rendering patterns.",
        },
      ],
      recommendation: `${optionB} wins decisively for SEO-critical sites (Score: 8.9 vs 7.5)`,
      breakeven: `If your app is behind authentication (dashboards, admin panels) where SEO doesn't matter, ${optionA}'s simplicity becomes more valuable.`,
      analysis: `Key Decision Factors:\n\n1. **SEO Importance**: Public-facing content sites need ${optionB}. Internal dashboards can use ${optionA}.\n2. **Performance Metrics**: ${optionB} delivers sub-1s First Contentful Paint. ${optionA} takes 2-3s on slow connections.\n3. **Team Skills**: If team knows Node.js, ${optionB} is easy. Pure frontend teams may prefer ${optionA}.\n4. **Hosting**: ${optionA} can deploy to any CDN. ${optionB} needs Node.js runtime (Vercel/Netlify/AWS).`,
      _isMockData: true,
    };
  }

  // Generic fallback
  return {
    options: [
      {
        name: optionA,
        overallScore: 8.2,
        breakdown: {
          Cost: 8,
          Performance: 9,
          Scalability: 8,
          "Developer Experience": 8,
        },
        strengths: "Strong community support and mature ecosystem. Well-documented with extensive learning resources. Production-ready with proven track record.",
        weaknesses: "May have steeper learning curve for beginners. Some advanced features require additional configuration. Potential vendor lock-in concerns.",
        tradeoffs: "You gain robust production capabilities and community support, but may face initial complexity and setup overhead.",
      },
      {
        name: optionB,
        overallScore: 7.6,
        breakdown: {
          Cost: 7,
          Performance: 7,
          Scalability: 8,
          "Developer Experience": 8,
        },
        strengths: "Modern approach with innovative features. Growing community and active development. Often more flexible for rapid prototyping.",
        weaknesses: "Smaller ecosystem compared to alternatives. Fewer third-party integrations available. May have less enterprise support.",
        tradeoffs: "You gain modern features and flexibility, but sacrifice some ecosystem maturity and battle-tested stability.",
      },
    ],
    recommendation: `${optionA} edges out ${optionB} for this use case (Score: 8.2 vs 7.6)`,
    breakeven: `Consider ${optionB} if you prioritize cutting-edge features over ecosystem maturity, or if your use case aligns specifically with ${optionB}'s strengths.`,
    analysis: `This is a generic comparison based on common technology patterns. For a more accurate analysis:\n\n1. Add your specific use case details\n2. Define your exact constraints and priorities\n3. Consider your team's existing expertise\n4. Evaluate long-term maintenance implications\n\nNote: This analysis uses demo data. Add your OpenAI API credits for AI-powered comparisons.`,
    _isMockData: true,
  };
}
