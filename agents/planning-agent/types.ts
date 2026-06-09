export interface TestStep {
  action: string;
  target: string;
  value?: string;
}

export interface TestPlan {
  testName: string;
  description: string;
  steps: TestStep[];
}