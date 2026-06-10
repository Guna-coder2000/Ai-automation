import * as fs from 'fs';
import * as path from 'path';

export class ExecutionLogger {

    private logFolder =
        path.join(
            process.cwd(),
            'logging',
            'execution-logs'
        );

    private logFile =
        path.join(
            this.logFolder,
            'execution.log'
        );

    constructor() {

        this.createLogFile();

    }

    logInfo(
        message: string
    ): void {

        this.appendToLog(
            `[INFO] ${message}`
        );

    }

    logWarning(
        message: string
    ): void {

        this.appendToLog(
            `[WARNING] ${message}`
        );

    }

    logError(
        message: string
    ): void {

        this.appendToLog(
            `[ERROR] ${message}`
        );

    }

    logDebug(
        message: string
    ): void {

        this.appendToLog(
            `[DEBUG] ${message}`
        );

    }

    createLogFile(): void {

        if (
            !fs.existsSync(
                this.logFolder
            )
        ) {

            fs.mkdirSync(
                this.logFolder,
                { recursive: true }
            );

        }

        if (
            !fs.existsSync(
                this.logFile
            )
        ) {

            fs.writeFileSync(
                this.logFile,
                ''
            );

        }

    }

    appendToLog(
        message: string
    ): void {

        const timestamp =
            new Date().toISOString();

        fs.appendFileSync(
            this.logFile,
            `${timestamp} ${message}\n`,
            'utf-8'
        );

    }

    clearLogs(): void {

        fs.writeFileSync(
            this.logFile,
            ''
        );

    }

    getLogHistory(): string[] {

        if (
            !fs.existsSync(
                this.logFile
            )
        ) {

            return [];

        }

        const content =
            fs.readFileSync(
                this.logFile,
                'utf-8'
            );

        return content
            .split('\n')
            .filter(
                line =>
                    line.trim().length > 0
            );

    }

    archiveLogs(): boolean {

        if (
            !fs.existsSync(
                this.logFile
            )
        ) {

            return false;

        }

        const archiveFile =
            path.join(
                this.logFolder,
                `archive-${Date.now()}.log`
            );

        fs.copyFileSync(
            this.logFile,
            archiveFile
        );

        return true;

    }

    getLogStatistics(): string {

        const logs =
            this.getLogHistory();

        return `
Total Logs : ${logs.length}
Log File : ${this.logFile}
        `;

    }

}