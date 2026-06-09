export interface TestStep {
  stepNumber: number;
  action: string;
  target: string;
  status: string;
  value?: string;
}

export interface TestPlan {
   testName: string;
  description: string;
  version: string;
  createdBy: string;
  steps: TestStep[];
}