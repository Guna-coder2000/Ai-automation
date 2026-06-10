export class RetryManager {

    async executeWithRetry(
        action: () => Promise<void>,
        maxRetries: number = 3,
        retryDelay: number = 2000
    ): Promise<void> {

        let attempt = 0;

        while (attempt < maxRetries) {

            try {

                await action();

                console.log(
                    `Execution Succeeded On Attempt ${attempt + 1}`
                );

                return;

            } catch (error) {

                attempt++;

                console.error(
                    `Attempt ${attempt} Failed`,
                    error
                );

                if (attempt >= maxRetries) {

                    throw new Error(
                        'Maximum Retry Attempts Reached'
                    );

                }

                await this.delay(retryDelay);

            }

        }

    }

    private async delay(
        milliseconds: number
    ): Promise<void> {

        return new Promise(
            resolve =>
                setTimeout(
                    resolve,
                    milliseconds
                )
        );

    }

}