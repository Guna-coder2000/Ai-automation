import { SelfHealingEngine } from './self-healing-engine';
import { HealingReport } from './healing-report';

const healingEngine =
    new SelfHealingEngine();

const healingReport =
    new HealingReport();

const result =
    healingEngine.executeHealing();

const reportPath =
    healingReport.generateReport({

        originalLocator:
            '#brokenLocator',

        healedLocator:
            '#healedLocator',

        success:
            result,

        timestamp:
            new Date().toISOString(),

        remarks:
            'Locator Successfully Repaired'

    });

console.log(
    'Healing Result:',
    result
);

console.log(
    'Healing Report:',
    reportPath
);