"use client"
import { api } from "@/lib/api";
import { AlertCircle } from "lucide-react";
import { useState, useEffect } from "react";

const ContextPage = ({ onNext }: { onNext: () => void }) => {
  const [context, setContext] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getSimulation().then((data) => {
      setContext(data.context);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center">
        <div className="text-white text-xl">Loading simulation...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">The Situation</h2>

        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 mb-6">
          <p className="text-slate-200 text-lg leading-relaxed mb-6">
            {context.summary}
          </p>

          <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
            <AlertCircle className="w-5 h-5 text-amber-500" />
            Key Constraints
          </h3>
          <ul className="space-y-2">
            {context.constraints.map((constraint: string, i: number) => (
              <li key={i} className="text-slate-300 flex items-start gap-2">
                <span className="text-blue-400 mt-1">•</span>
                <span>{constraint}</span>
              </li>
            ))}
          </ul>
        </div>

        <button
          onClick={onNext}
          className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
        >
          Make First Decision
        </button>
      </div>
    </div>
  );
};
export default ContextPage;
