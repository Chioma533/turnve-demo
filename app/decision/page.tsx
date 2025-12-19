"use client";
import MeterVisualization from "@/components/three/Meter";
import { api } from "@/lib/api";
import { useState } from "react";
const DecisionPage = ({
  onComplete,
}: {
  onComplete: (results: any[]) => void;
}) => {
  const [step, setStep] = useState(0);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [results, setResults] = useState<any[]>([]);

  const decisions = [
    {
      prompt:
        "With 6 weeks until launch and 68% onboarding abandonment, what's your call?",
      options: [
        {
          id: "delay",
          label: "Delay launch for redesign",
          desc: "Risk: Marketing budget waste",
        },
        {
          id: "launch",
          label: "Launch as scheduled",
          desc: "Risk: Poor user experience",
        },
        {
          id: "compromise",
          label: "Quick fixes only",
          desc: "Risk: Technical debt",
        },
      ],
    },
    {
      prompt: "The CEO is pushing back on any delays. How do you respond?",
      options: [
        {
          id: "data",
          label: "Present abandonment data",
          desc: "Show impact of poor UX",
        },
        {
          id: "comply",
          label: "Agree to original timeline",
          desc: "Preserve relationship",
        },
        {
          id: "negotiate",
          label: "Propose phased rollout",
          desc: "Compromise solution",
        },
      ],
    },
    {
      prompt: "Marketing wants to know: Do we change the campaign messaging?",
      options: [
        {
          id: "honest",
          label: "Yes, set realistic expectations",
          desc: "Protect brand trust",
        },
        {
          id: "optimistic",
          label: "Keep original messaging",
          desc: "Maintain momentum",
        },
        {
          id: "pivot",
          label: "Focus on beta program",
          desc: "Buy time for improvements",
        },
      ],
    },
  ];

  const handleDecision = async (choice: string) => {
    setLoading(true);
    const response = await api.makeDecision(choice);
    setResult(response);
    setLoading(false);

    const newResults = [...results, response];
    setResults(newResults);

    setTimeout(() => {
      setResult(null);
      if (step < decisions.length - 1) {
        setStep(step + 1);
      } else {
        onComplete(newResults);
      }
    }, 3000);
  };

  const currentDecision = decisions[step];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-white">
            Decision {step + 1} of {decisions.length}
          </h2>
          <div className="flex gap-2">
            {decisions.map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-full ${
                  i <= step ? "bg-blue-500" : "bg-slate-600"
                }`}
              />
            ))}
          </div>
        </div>

        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 mb-8">
          <p className="text-xl text-slate-100 mb-8">
            {currentDecision.prompt}
          </p>

          {!loading && !result && (
            <div className="space-y-4">
              {currentDecision.options.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleDecision(option.id)}
                  className="w-full text-left p-6 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all border border-slate-600 hover:border-blue-500"
                >
                  <div className="font-semibold text-white mb-1">
                    {option.label}
                  </div>
                  <div className="text-sm text-slate-400">{option.desc}</div>
                </button>
              ))}
            </div>
          )}

          {loading && (
            <div className="text-center py-8">
              <div className="text-slate-300 mb-4">Analyzing decision...</div>
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto" />
            </div>
          )}

          {result && (
            <div className="space-y-6">
              <div className="text-slate-200 leading-relaxed">
                {result.feedback}
              </div>
              <MeterVisualization
                value={result.metrics.userSat}
                impact={result.impact}
              />
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-400">
                    {result.metrics.userSat}%
                  </div>
                  <div className="text-sm text-slate-400">User Sat</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-400">
                    {result.metrics.revenue}%
                  </div>
                  <div className="text-sm text-slate-400">Revenue</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-400">
                    {result.metrics.team}%
                  </div>
                  <div className="text-sm text-slate-400">Team Morale</div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
export default DecisionPage;
