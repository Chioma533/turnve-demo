"use client";

import ContextPage from "@/app/context/page";
import DecisionPage from "@/app/decision/page";
import LandingPage from "@/app/landing/page";
import OutcomePage from "@/app/outcome/page";
import ScenarioPage from "@/app/scenerio/page";
import { useState } from "react";


export default function AppFlow() {
  const [screen, setScreen] = useState("landing");
  const [results, setResults] = useState<any[]>([]);

  const handleRestart = () => {
    setResults([]);
    setScreen("landing");
  };

  return (
    <>
      {screen === "landing" && (
        <LandingPage onNext={() => setScreen("scenario")} />
      )}
      {screen === "scenario" && (
        <ScenarioPage onNext={() => setScreen("context")} />
      )}
      {screen === "context" && (
        <ContextPage onNext={() => setScreen("decision")} />
      )}
      {screen === "decision" && (
        <DecisionPage
          onComplete={(res) => {
            setResults(res);
            setScreen("outcome");
          }}
        />
      )}
      {screen === "outcome" && (
        <OutcomePage results={results} onRestart={handleRestart} />
      )}
    </>
  );
}
