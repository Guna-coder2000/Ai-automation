import { TestPlan, TestStep } from "./types";

export class PlanBuilder {
  build(testName: string, steps: TestStep[]): TestPlan {
    return {
      testName,
      description: "",
      version: "1.0",
      createdBy: "PlanningAgent",
      steps,
    };
  }
}