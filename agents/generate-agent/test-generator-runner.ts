import { GenerateAgent } from './generate-agent';

const plan = {
    testName: 'Login Test',
    steps: [
        {
            action: 'goto',
            target: 'https://example.com'
        },
        {
            action: 'fill',
            target: '#username',
            value: 'admin'
        },
        {
            action: 'fill',
            target: '#password',
            value: 'admin123'
        },
        {
            action: 'click',
            target: '#login'
        },
        {
            action: 'verify',
            target: '#dashboard'
        }
    ]
};

const generator = new GenerateAgent();

const generatedFile = generator.generate(plan);

console.log(`Generated Successfully: ${generatedFile}`);