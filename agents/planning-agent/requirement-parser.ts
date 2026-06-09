import { TestStep } from "./types";

export class RequirementParser {
  parse(requirement: string): TestStep[] {
  const lines = requirement
    .split("\n")
    .map(line => line.trim())
    .filter(line => line.length > 0);

 const steps: TestStep[] = lines.map((line, index) => {
  let action = "manual";
  let target = line;
  let value = "";

  if (line.toLowerCase().startsWith("enter")) {
    action = "type";
    

    const cleaned = line.replace(/^enter\s+/i, "");

    if (cleaned.includes("=")) {
        const parts = cleaned.split("=");

        target = parts[0].trim();
        value = parts[1].trim();
    }
} else if (line.toLowerCase().startsWith("click")) {
    
    action = "click";
    target = line.replace(/^click\s+/i, "").trim();
  } else if (line.toLowerCase().startsWith("verify")) {
    action = "verify";
    target = line.replace(/^verify\s+/i, "").trim();
  } else if (line.toLowerCase().startsWith("open")) {
    action = "navigate";
    target = line.replace(/^open\s+/i, "").trim();
  }

  return {
    stepNumber: index + 1,
    action,
    target,
    value,
    status: "pending",
  };
});


return steps;
}
}