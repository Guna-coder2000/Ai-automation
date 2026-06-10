import { AIRunner } from './agents/ai-engine/ai-runner';

async function test() {

    const runner =
        new AIRunner();

    const result =
        await runner.generatePlan(
            'Login with valid username and password'
        );

    console.log(result);

}

test();