"use client";

export const dynamic = "force-dynamic";

import { Camera, CheckCircle2, Target } from "lucide-react";

type OutcomePageProps = {
  results?: any[];
  onRestart: () => void;
};

const OutcomePage = ({ results, onRestart }: OutcomePageProps) => {
  // ✅ Build-time & runtime safety
  if (!results || results.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900">
        <p className="text-slate-400 text-lg">
          No simulation results available.
        </p>
      </div>
    );
  }

  const avgScore = Math.round(
    results.reduce(
      (sum, r) =>
        sum + (r.metrics.userSat + r.metrics.revenue + r.metrics.team) / 3,
      0
    ) / results.length
  );

  const outcome =
    avgScore >= 70
      ? {
          title: "Strong Performance",
          summary:
            "You balanced stakeholder needs effectively, making data-driven decisions that preserved both product quality and team morale. Your approach demonstrated senior product leadership.",
          actions: [
            "Document your decision framework for future launches",
            "Share learnings with cross-functional teams",
            "Establish metrics dashboard for ongoing monitoring",
          ],
        }
      : avgScore >= 50
      ? {
          title: "Mixed Results",
          summary:
            "You navigated some challenges successfully but missed opportunities to align stakeholders earlier. Consider how proactive communication could have reduced friction points.",
          actions: [
            "Schedule regular stakeholder syncs earlier in process",
            "Build stronger data narrative for decision-making",
            "Create escalation protocols for timeline conflicts",
          ],
        }
      : {
          title: "Learning Opportunity",
          summary:
            "This scenario highlighted areas for growth in balancing competing priorities. The best product leaders use data to build consensus before tensions escalate.",
          actions: [
            "Develop earlier warning systems for UX issues",
            "Practice stakeholder management techniques",
            "Study successful product launch case studies",
          ],
        };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 p-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white mb-8">
          Simulation Complete
        </h2>

        <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 mb-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="text-5xl font-bold text-blue-400">{avgScore}</div>
            <div>
              <div className="text-2xl font-semibold text-white">
                {outcome.title}
              </div>
              <div className="text-slate-400">Overall Performance Score</div>
            </div>
          </div>

          <div className="h-4 bg-slate-700 rounded-full overflow-hidden mb-8">
            <div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-400 transition-all duration-1000"
              style={{ width: `${avgScore}%` }}
            />
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Camera className="w-5 h-5 text-blue-400" />
              AI Coach Analysis
            </h3>
            <p className="text-slate-200 leading-relaxed">{outcome.summary}</p>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-green-400" />
              Recommended Actions
            </h3>
            <ul className="space-y-3">
              {outcome.actions.map((action, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-200">
                  <CheckCircle2 className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                  <span>{action}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex gap-4">
          <button
            onClick={onRestart}
            className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
          >
            Try Another Scenario
          </button>
          <button className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white font-semibold rounded-lg transition-all border border-slate-600">
            Export Results
          </button>
        </div>
      </div>
    </div>
  );
};

export default OutcomePage;
