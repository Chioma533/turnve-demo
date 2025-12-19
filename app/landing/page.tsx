import { Zap } from "lucide-react";

const LandingPage = ({ onNext }: { onNext: () => void }) => (
  <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 flex items-center justify-center p-4">
    <div className="max-w-3xl text-center space-y-8">
      <div className="flex items-center justify-center gap-3 mb-8">
        <Zap className="w-12 h-12 text-blue-400" />
        <h1 className="text-6xl font-bold text-white">TURNVE</h1>
      </div>
      <p className="text-2xl text-blue-100 font-light leading-relaxed">
        Practice real-world product leadership decisions in risk-free
        simulations.
      </p>
      <button
        onClick={onNext}
        className="mt-12 px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg text-lg transition-all shadow-xl hover:shadow-2xl"
      >
        Start Simulation
      </button>
    </div>
  </div>
);

export default LandingPage