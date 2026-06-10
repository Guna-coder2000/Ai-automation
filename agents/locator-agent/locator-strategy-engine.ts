export class LocatorStrategyEngine {

    generateXPath(id: string): string {
        return `//*[@id='${id}']`;
    }

    generateCSS(id: string): string {
        return `#${id}`;
    }

    generateDynamicXPath(attribute: string): string {
        return `//*[contains(@id,'${attribute}')]`;
    }

    generateRelativeXPath(tagName: string): string {
        return `//${tagName}`;
    }

    generateAttributeLocator(
        attribute: string,
        value: string
    ): string {

        return `[${attribute}='${value}']`;

    }

    generateTextLocator(
        text: string
    ): string {

        return `text=${text}`;

    }

    generateRoleLocator(
        role: string
    ): string {

        return `role=${role}`;

    }

    generateLocatorPriorityRules(): string[] {

        return [
            'id',
            'css',
            'xpath',
            'text',
            'role'
        ];

    }

    validateLocator(
        locator: string
    ): boolean {

        return locator.trim().length > 0;

    }

    generateFallbackLocators(
        id: string
    ): string[] {

        return [
            this.generateCSS(id),
            this.generateXPath(id),
            this.generateDynamicXPath(id)
        ];

    }

}