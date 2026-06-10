import * as fs from 'fs';
import * as path from 'path';

import { HealingResult } from './types';

export class HealingReport {

    generateReport(
        result: HealingResult
    ): string {

        const reportFolder =
            path.join(
                process.cwd(),
                'agents',
                'healing-agent',
                'fixed-tests'
            );

        if (!fs.existsSync(reportFolder)) {

            fs.mkdirSync(
                reportFolder,
                { recursive: true }
            );

        }

        const reportPath =
            path.join(
                reportFolder,
                `healing-report-${Date.now()}.json`
            );

        fs.writeFileSync(
            reportPath,
            JSON.stringify(
                result,
                null,
                2
            ),
            'utf-8'
        );

        return reportPath;

    }

}