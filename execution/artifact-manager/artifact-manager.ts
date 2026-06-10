import * as fs from 'fs';
import * as path from 'path';

export class ArtifactManager {

    private artifactFolder =
        path.join(process.cwd(), 'execution', 'artifacts');

    constructor() {

        if (!fs.existsSync(this.artifactFolder)) {

            fs.mkdirSync(
                this.artifactFolder,
                { recursive: true }
            );

        }

    }

    saveArtifact(
        fileName: string,
        content: string
    ): string {

        const filePath =
            path.join(
                this.artifactFolder,
                fileName
            );

        fs.writeFileSync(
            filePath,
            content,
            'utf-8'
        );

        return filePath;

    }

    readArtifact(
        fileName: string
    ): string {

        const filePath =
            path.join(
                this.artifactFolder,
                fileName
            );

        if (!fs.existsSync(filePath)) {

            throw new Error(
                'Artifact Not Found'
            );

        }

        return fs.readFileSync(
            filePath,
            'utf-8'
        );

    }

    deleteArtifact(
        fileName: string
    ): boolean {

        const filePath =
            path.join(
                this.artifactFolder,
                fileName
            );

        if (
            fs.existsSync(filePath)
        ) {

            fs.unlinkSync(filePath);

            return true;

        }

        return false;

    }

    artifactExists(
        fileName: string
    ): boolean {

        return fs.existsSync(
            path.join(
                this.artifactFolder,
                fileName
            )
        );

    }

    getAllArtifacts(): string[] {

        return fs.readdirSync(
            this.artifactFolder
        );

    }

    clearArtifacts(): void {

        const files =
            this.getAllArtifacts();

        for (const file of files) {

            fs.unlinkSync(
                path.join(
                    this.artifactFolder,
                    file
                )
            );

        }

    }

    artifactCount(): number {

        return this.getAllArtifacts()
            .length;

    }

}