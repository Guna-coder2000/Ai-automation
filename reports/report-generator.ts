import * as fs from 'fs';
import * as path from 'path';
import { ExecutionReport } from './report.types';
import { ExecutionResult } from './execution-result';

export class ReportGenerator {

    private reportData: ExecutionReport;
    private executionResult?: ExecutionResult;

    private htmlFolder =
        path.join(
            process.cwd(),
            'reports',
            'html'
        );

    private jsonFolder =
        path.join(
            process.cwd(),
            'reports',
            'json'
        );

    constructor(
        reportData?: ExecutionReport,
        executionResult?: ExecutionResult
    ) {

        this.reportData =
            reportData ??
            {
                totalTests: 0,
                passedTests: 0,
                failedTests: 0,
                executionTime: '0s',
                successRate: 0,
                generatedAt:
                    new Date().toISOString()
            };
        this.executionResult =executionResult;

        if (!fs.existsSync(this.htmlFolder)) {

            fs.mkdirSync(
                this.htmlFolder,
                { recursive: true }
            );

        }

        if (!fs.existsSync(this.jsonFolder)) {

            fs.mkdirSync(
                this.jsonFolder,
                { recursive: true }
            );

        }

    }

    generateHtmlReport(): string {

        return `
<!DOCTYPE html>
<html>

<head>

<title>AI Playwright Report</title>

<style>

body {

font-family: Arial, sans-serif;
padding: 20px;

}

table {

border-collapse: collapse;
width: 60%;

}

th, td {

border: 1px solid black;
padding: 10px;
text-align: left;

}

</style>

</head>

<body>

<h1>AI Playwright Framework Report</h1>

<h2>Execution Summary</h2>

<p>${this.getExecutionSummary()}</p>

<h2>Statistics</h2>

<table>

<tr>
<th>Total Tests</th>
<td>${this.reportData.totalTests}</td>
</tr>

<tr>
<th>Passed Tests</th>
<td>${this.reportData.passedTests}</td>
</tr>

<tr>
<th>Failed Tests</th>
<td>${this.reportData.failedTests}</td>
</tr>

<tr>
<th>Success Rate</th>
<td>${this.reportData.successRate}%</td>
</tr>

</table>

</body>

</html>
`;

    }

    generateJsonReport(): string {

        return JSON.stringify(
            {
                summary:
                    this.getExecutionSummary(),

                success:
                    this.generateSuccessSummary(),

                failure:
                    this.generateFailureSummary(),

                statistics:
                    this.generateStatistics(),

                generatedAt:
                    this.reportData.generatedAt
            },
            null,
            2
        );

    }

    saveHtmlReport(): string {

        const filePath =
            path.join(
                this.htmlFolder,
                `report-${Date.now()}.html`
            );

        fs.writeFileSync(
            filePath,
            this.generateHtmlReport(),
            'utf-8'
        );

        return filePath;

    }

    saveJsonReport(): string {

        const filePath =
            path.join(
                this.jsonFolder,
                `report-${Date.now()}.json`
            );

        fs.writeFileSync(
            filePath,
            this.generateJsonReport(),
            'utf-8'
        );

        return filePath;

    }

    getExecutionSummary(): string {

        return `
Execution Time : ${this.reportData.executionTime}
<br>
Generated At : ${this.reportData.generatedAt}
`;

    }

    generateFailureSummary(): string {

        return `${this.reportData.failedTests} Failed Tests`;

    }

    generateSuccessSummary(): string {

        return `${this.reportData.passedTests} Passed Tests`;

    }

    generateStatistics(): string {

        return `
        Total Tests : ${this.reportData.totalTests}
        Passed Tests : ${this.reportData.passedTests}
        Failed Tests : ${this.reportData.failedTests}
        Success Rate : ${this.reportData.successRate}%
        `;

    }
    updateExecutionResult(
            result: ExecutionResult
        ): void {

            this.executionResult =
                result;

            this.reportData.totalTests =
                result.totalTests;

            this.reportData.passedTests =
                result.passedTests;

            this.reportData.failedTests =
                result.failedTests;

            this.reportData.executionTime =
                result.executionTime;

            this.reportData.successRate =
                result.totalTests === 0
                    ? 0
                    : Math.round(
                        (
                            result.passedTests /
                            result.totalTests
                        ) * 100
                    );

        }



}