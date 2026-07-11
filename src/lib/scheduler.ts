/**
 * Scheduler API Polyfill/Wrapper
 * Provides safe fallbacks for requestIdleCallback in environments that don't support it (like Safari or some server environments)
 */

type IdleCallbackHandle = number | ReturnType<typeof setTimeout>;

type IdleDeadline = {
    readonly didTimeout: boolean;
    timeRemaining: () => number;
};

type IdleRequestCallback = (deadline: IdleDeadline) => void;

interface IdleRequestOptions {
    timeout?: number;
}

export const safeRequestIdleCallback = (
    cb: IdleRequestCallback,
    options?: IdleRequestOptions
): IdleCallbackHandle => {
    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (window as any).requestIdleCallback(cb, options);
    }

    const start = Date.now();
    return setTimeout(() => {
        cb({
            didTimeout: false,
            timeRemaining: () => Math.max(0, 50 - (Date.now() - start)),
        });
    }, 1) as unknown as IdleCallbackHandle;
};

export const safeCancelIdleCallback = (handle: IdleCallbackHandle): void => {
    if (typeof window !== 'undefined' && 'cancelIdleCallback' in window) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        return (window as any).cancelIdleCallback(handle);
    }
    clearTimeout(handle as number);
};
