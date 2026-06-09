import { RequirementParser } from "./requirement-parser";
import { PlanBuilder } from "./plan-builder";
import { TestPlan } from "./types";

export class Planner {
  private parser = new RequirementParser();
  private builder = new PlanBuilder();

  createPlan(requirement: string): TestPlan {
    const steps = this.parser.parse(requirement);

    return this.builder.build("Generated Test", steps);
  }
}
