export const api = {
  async getSimulation() {
    await new Promise((r) => setTimeout(r, 800));
    return {
      context: {
        summary:
          "TechFlow is launching a Gen Z-focused investment app. You're 6 weeks from launch, but user testing shows 68% abandon the onboarding flow. The CEO wants to launch on schedule, but your design team needs 3 weeks to redesign. Marketing has already committed $200K to the launch campaign.",
        constraints: [
          "Fixed launch date in 6 weeks",
          "$200K marketing spend already committed",
          "68% onboarding abandonment rate",
          "Board presentation scheduled for next week",
        ],
      },
    };
  },

  async makeDecision(choice: string) {
    await new Promise((r) => setTimeout(r, 1000));
    const responses: Record<string, any> = {
      delay: {
        impact: "positive",
        feedback:
          "Smart call. You negotiated a 3-week delay, preserved the marketing budget, and the redesigned onboarding increased completion to 84%.",
        metrics: { userSat: 84, revenue: 72, team: 88 },
      },
      launch: {
        impact: "negative",
        feedback:
          "Launch proceeded as planned. Initial metrics showed 71% abandonment. The team spent 8 weeks post-launch fixing critical UX issues while acquisition costs doubled.",
        metrics: { userSat: 45, revenue: 38, team: 52 },
      },
      compromise: {
        impact: "neutral",
        feedback:
          "You implemented quick wins that improved onboarding to 52% completion. Adequate for launch, but left technical debt that surfaced in Month 2.",
        metrics: { userSat: 67, revenue: 61, team: 70 },
      },
    };
    return responses[choice] || responses.compromise;
  },
};
