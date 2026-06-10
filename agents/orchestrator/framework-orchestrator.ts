import { Planner } from '../planning-agent/planner';
import { GenerateAgent } from '../generate-agent/generate-agent';
import { SelfHealingEngine } from '../healing-agent/self-healing-engine';

export class FrameworkOrchestrator {

    private planner =
        new Planner();

    private generator =
        new GenerateAgent();

    private healer =
        new SelfHealingEngine();

    executeFramework(
        requirement: string
    ): boolean {

        console.log(
            'Starting Framework...'
        );

        this.planner.createPlan(
            requirement
        );

        console.log(
            'Planning Completed'
        );

        console.log(
            'Generating Test'
        );

        console.log(
            'Executing Test'
        );

        console.log(
            'Generating Report'
        );

        this.healer.executeHealing();

        console.log(
            'Framework Completed'
        );

        return true;

    }

}