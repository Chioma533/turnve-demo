const ScenarioPage = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 flex items-center justify-center p-4">
    <div className="max-w-2xl w-full">
      <h2 className="text-3xl font-bold text-white mb-8">
        Choose Your Challenge
      </h2>
      <div className="bg-slate-800 rounded-xl p-8 border border-slate-700 shadow-2xl">
        <h3 className="text-2xl font-semibold text-white mb-4">
          Fintech Product Launch Under Pressure
        </h3>
        <div className="flex gap-4 mb-6">
          <span className="px-3 py-1 bg-blue-600 text-white text-sm font-medium rounded">
            Financial Services
          </span>
          <span className="px-3 py-1 bg-amber-600 text-white text-sm font-medium rounded">
            Intermediate
          </span>
          <span className="px-3 py-1 bg-slate-600 text-white text-sm font-medium rounded">
            ~8 minutes
          </span>
        </div>
        <p className="text-slate-300 mb-6 leading-relaxed">
          Navigate competing stakeholder priorities, technical constraints, and
          market pressures to deliver a successful product launch.
        </p>
        <button
          onClick={onNext}
          className="w-full px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg transition-all"
        >
          Start
        </button>
      </div>
    </div>
  </div>
);

export default ScenarioPage;