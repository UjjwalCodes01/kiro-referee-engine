"use client";

import { useState } from "react";
import { ArrowRightLeft, Loader2, Plus, Trash2 } from "lucide-react";

interface ComparisonFormProps {
  onSubmit: (data: any) => void;
  loading: boolean;
}

interface Constraint {
  id: string;
  name: string;
  value: number;
  weight: number;
}

export function ComparisonForm({ onSubmit, loading }: ComparisonFormProps) {
  const [optionA, setOptionA] = useState("");
  const [optionB, setOptionB] = useState("");
  const [useCase, setUseCase] = useState("");
  const [constraints, setConstraints] = useState<Constraint[]>([
    { id: "1", name: "Cost", value: 5, weight: 8 },
    { id: "2", name: "Performance", value: 7, weight: 7 },
    { id: "3", name: "Scalability", value: 6, weight: 6 },
  ]);

  const handleAddConstraint = () => {
    setConstraints([
      ...constraints,
      {
        id: Date.now().toString(),
        name: "",
        value: 5,
        weight: 5,
      },
    ]);
  };

  const handleRemoveConstraint = (id: string) => {
    setConstraints(constraints.filter((c) => c.id !== id));
  };

  const handleUpdateConstraint = (
    id: string,
    field: keyof Constraint,
    value: string | number
  ) => {
    setConstraints(
      constraints.map((c) => (c.id === id ? { ...c, [field]: value } : c))
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      optionA,
      optionB,
      useCase,
      constraints,
    });
  };

  // Popular comparison templates
  const templates = [
    {
      name: "Cloud Compute",
      optionA: "AWS Lambda",
      optionB: "AWS EC2",
      useCase: "Web application with variable traffic patterns",
      constraints: [
        { id: "1", name: "Cost Efficiency", value: 5, weight: 7 },
        { id: "2", name: "Execution Duration", value: 5, weight: 7 },
        { id: "3", name: "Auto-scaling", value: 5, weight: 6 },
        { id: "4", name: "Maintenance Overhead", value: 5, weight: 6 },
      ],
    },
    {
      name: "Database",
      optionA: "PostgreSQL",
      optionB: "MongoDB",
      useCase: "Application with structured data and relationships",
      constraints: [
        { id: "1", name: "Schema Flexibility", value: 5, weight: 7 },
        { id: "2", name: "Data Consistency", value: 5, weight: 7 },
        { id: "3", name: "Query Complexity", value: 5, weight: 6 },
        { id: "4", name: "Horizontal Scaling", value: 5, weight: 6 },
      ],
    },
    {
      name: "Frontend",
      optionA: "React",
      optionB: "Next.js",
      useCase: "Modern web application with public and private pages",
      constraints: [
        { id: "1", name: "SEO Requirements", value: 5, weight: 7 },
        { id: "2", name: "Learning Curve", value: 5, weight: 6 },
        { id: "3", name: "Performance", value: 5, weight: 7 },
        { id: "4", name: "Deployment Complexity", value: 5, weight: 6 },
      ],
    },
    {
      name: "API Gateway",
      optionA: "REST API",
      optionB: "GraphQL",
      useCase: "API for mobile and web clients with different data needs",
      constraints: [
        { id: "1", name: "Flexibility", value: 5, weight: 8 },
        { id: "2", name: "Learning Curve", value: 5, weight: 6 },
        { id: "3", name: "Over-fetching Prevention", value: 5, weight: 7 },
        { id: "4", name: "Caching", value: 5, weight: 6 },
      ],
    },
    {
      name: "Hosting",
      optionA: "Vercel",
      optionB: "Netlify",
      useCase: "Deploy and host a Next.js application",
      constraints: [
        { id: "1", name: "Ease of Setup", value: 5, weight: 7 },
        { id: "2", name: "Build Performance", value: 5, weight: 6 },
        { id: "3", name: "Pricing", value: 5, weight: 7 },
        { id: "4", name: "Serverless Functions", value: 5, weight: 6 },
      ],
    },
    {
      name: "State Management",
      optionA: "Redux",
      optionB: "Zustand",
      useCase: "Manage complex application state in React app",
      constraints: [
        { id: "1", name: "Boilerplate Amount", value: 5, weight: 7 },
        { id: "2", name: "DevTools Support", value: 5, weight: 6 },
        { id: "3", name: "Bundle Size", value: 5, weight: 7 },
        { id: "4", name: "TypeScript Support", value: 5, weight: 6 },
      ],
    },
  ];

  const applyTemplate = (template: typeof templates[0]) => {
    setOptionA(template.optionA);
    setOptionB(template.optionB);
    setUseCase(template.useCase);
    setConstraints(template.constraints);
  };

  return (
    <div className="rounded-2xl border border-white/10 bg-black/50 p-6 backdrop-blur-md md:p-8">
      {/* Template Buttons */}
      <div className="mb-6">
        <p className="mb-3 text-sm font-medium text-gray-300">Quick Start Templates:</p>
        <div className="flex flex-wrap gap-2">
          {templates.map((template) => (
            <button
              key={template.name}
              onClick={() => applyTemplate(template)}
              className="rounded-lg border border-purple-500/30 bg-purple-500/10 px-4 py-2 text-sm text-purple-300 transition-colors hover:bg-purple-500/20"
            >
              {template.name}
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Comparison Options */}
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Option A
            </label>
            <input
              type="text"
              value={optionA}
              onChange={(e) => setOptionA(e.target.value)}
              placeholder="e.g., AWS Lambda"
              required
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-300">
              Option B
            </label>
            <input
              type="text"
              value={optionB}
              onChange={(e) => setOptionB(e.target.value)}
              placeholder="e.g., AWS EC2"
              required
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
            />
          </div>
        </div>

        {/* Use Case */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-300">
            Your Use Case (Optional)
          </label>
          <textarea
            value={useCase}
            onChange={(e) => setUseCase(e.target.value)}
            placeholder="Describe your project requirements, constraints, or specific scenario..."
            rows={3}
            className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-500/50"
          />
        </div>

        {/* Constraints */}
        <div>
          <div className="mb-3 flex items-center justify-between">
            <label className="text-sm font-medium text-gray-300">
              Constraints & Priorities
            </label>
            <button
              type="button"
              onClick={handleAddConstraint}
              className="flex items-center gap-1 text-sm text-purple-400 hover:text-purple-300"
            >
              <Plus className="h-4 w-4" />
              Add Constraint
            </button>
          </div>

          <div className="space-y-4">
            {constraints.map((constraint) => (
              <div
                key={constraint.id}
                className="rounded-lg border border-white/10 bg-white/5 p-4"
              >
                <div className="mb-3 flex items-center gap-2">
                  <input
                    type="text"
                    value={constraint.name}
                    onChange={(e) =>
                      handleUpdateConstraint(constraint.id, "name", e.target.value)
                    }
                    placeholder="Constraint name (e.g., Cost)"
                    className="flex-1 rounded border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-500 focus:border-purple-500 focus:outline-none"
                  />
                  {constraints.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveConstraint(constraint.id)}
                      className="text-red-400 hover:text-red-300"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs text-gray-400">
                      Your Requirement (1-10)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={constraint.value}
                        onChange={(e) =>
                          handleUpdateConstraint(
                            constraint.id,
                            "value",
                            parseInt(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                      <span className="w-8 text-right text-sm font-medium text-white">
                        {constraint.value}
                      </span>
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs text-gray-400">
                      Priority Weight (1-10)
                    </label>
                    <div className="flex items-center gap-3">
                      <input
                        type="range"
                        min="1"
                        max="10"
                        value={constraint.weight}
                        onChange={(e) =>
                          handleUpdateConstraint(
                            constraint.id,
                            "weight",
                            parseInt(e.target.value)
                          )
                        }
                        className="flex-1"
                      />
                      <span className="w-8 text-right text-sm font-medium text-white">
                        {constraint.weight}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading || !optionA || !optionB}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-4 font-semibold text-white transition-all hover:from-purple-600 hover:to-blue-600 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 className="h-5 w-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <ArrowRightLeft className="h-5 w-5" />
              Compare Options
            </>
          )}
        </button>
      </form>
    </div>
  );
}
