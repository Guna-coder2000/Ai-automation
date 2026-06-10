import * as fs from 'fs';
import * as path from 'path';

export class ScriptSaver {

    generateFileName(testName: string): string {

        return `${testName.replace(/\s+/g, '-').toLowerCase()}.spec.ts`;

    }

    generateMultipleFiles(): string[] {

        return [];

    }

    generateFolderStructure(): string {

        const outputFolder = path.join(
            process.cwd(),
            'playwright',
            'generated-tests'
        );

        if (!fs.existsSync(outputFolder)) {

            fs.mkdirSync(outputFolder, { recursive: true });

        }

        return outputFolder;

    }

    saveScript(
        testName: string,
        code: string
    ): string {

        const folder = this.generateFolderStructure();

        const fileName = this.generateFileName(testName);

        const fullPath = path.join(folder, fileName);

        fs.writeFileSync(fullPath, code);

        return fullPath;

    }

}