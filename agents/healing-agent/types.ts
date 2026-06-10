export interface FailureDetails {

    errorMessage: string;

    failedLocator: string;

    failedStep: string;

    stackTrace: string;

    failureType: string;

}

export interface HealingResult {

    originalLocator: string;

    healedLocator: string;

    success: boolean;

    timestamp: string;

    remarks: string;

}