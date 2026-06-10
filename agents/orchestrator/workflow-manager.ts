import { FrameworkOrchestrator } from './framework-orchestrator';

export class WorkflowManager {

    private orchestrator =
        new FrameworkOrchestrator();

    runWorkflow(
        requirement: string
    ): boolean {

        console.log(
            'Workflow Started'
        );

        const result =
            this.orchestrator
                .executeFramework(
                    requirement
                );

        console.log(
            'Workflow Finished'
        );

        return result;

    }

    validateWorkflow(): boolean {

        return true;

    }

    stopWorkflow(): boolean {

        return true;

    }

    restartWorkflow(): boolean {

        return true;

    }

}