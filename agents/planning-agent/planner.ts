import { RequirementParser } from "./requirement-parser";
import { PlanBuilder } from "./plan-builder";
import { TestPlan } from "./types";

export class Planner {
  private parser = new RequirementParser();
  private builder = new PlanBuilder();

  createPlan(requirement: string): TestPlan {
    const steps = this.parser.parse(requirement);

    const testName = steps.length
  ? `${steps[0].action.toUpperCase()} Test`
  : "Generated Test";

return this.builder.build(testName, steps);
  }
}