import { TestStep } from "./types";

export class RequirementParser {
  parse(requirement: string): TestStep[] {
  const lines = requirement
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

 const steps: TestStep[] = lines.map((line, index) => {
  let action = "manual";

  if (line.toLowerCase().startsWith("enter")) {
    action = "type";
  } else if (line.toLowerCase().startsWith("click")) {
    action = "click";
  } else if (line.toLowerCase().startsWith("verify")) {
    action = "verify";
  } else if (line.toLowerCase().startsWith("open")) {
    action = "navigate";
  }

  return {
    stepNumber: index + 1,
    action,
    target: line,
    status: "pending",
  };
});
console.log(steps);

return steps;
}
}