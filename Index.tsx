import Layout from "@/components/Layout";
import ToolCard from "@/components/ToolCard";
import { aiTools, calculatorCategories } from "@/data/tools";
import { Link } from "react-router-dom";

const popularAIToolSlugs = [
  "username-generator",
  "blog-title-generator",
  "business-name-generator",
  "instagram-caption-generator",
  "random-password-generator",
];

const popularAITools = popularAIToolSlugs
  .map(s => aiTools.find(t => t.slug === s))
  .filter(Boolean)!;

export default function Index() {
  return (
    <Layout>
      {/* Hero */}
      <section className="py-16 md:py-24 text-center">
        <div className="container px-4">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
            Fast, Free Calculators &amp; Smart Tools
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            QuickCalcHub gives you instant access to calculators, generators, and AI-style tools — no sign-up, no ads, no nonsense.
          </p>
        </div>
      </section>

      {/* Popular AI Tools */}
      <section className="pb-16">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Popular AI Tools</h2>
            <Link to="/ai-tools" className="text-sm font-medium text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {popularAITools.map(tool => tool && (
              <ToolCard
                key={tool.slug}
                icon={tool.icon}
                title={tool.title}
                description={tool.shortDescription}
                to={`/ai-tools/${tool.slug}`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Calculator Categories */}
      <section className="pb-16">
        <div className="container px-4">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Calculator Categories</h2>
            <Link to="/calculators" className="text-sm font-medium text-primary hover:underline">
              View all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {calculatorCategories.map(cat => (
              <div
                key={cat.slug}
                className="rounded-lg border border-border bg-card p-5"
              >
                <div className="text-2xl mb-3">{cat.icon}</div>
                <h3 className="font-semibold text-card-foreground mb-1">{cat.title}</h3>
                <p className="text-sm text-muted-foreground mb-3">{cat.description}</p>
                <ul className="text-sm space-y-1">
                  {cat.tools.map(t => (
                    <li key={t.slug}>
                      <Link to={`/calculators/${t.slug}`} className="text-primary hover:underline">
                        {t.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}
