// Let callers handle unavailable browser storage and quota failures.
export function readBrowserStorage(key: string): string | null {
    return localStorage.getItem(key)
}

export function writeBrowserStorage(key: string, value: string): void {
    localStorage.setItem(key, value)
}
