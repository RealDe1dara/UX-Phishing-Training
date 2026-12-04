import {readBrowserStorage, writeBrowserStorage} from './browserStorage.ts'

export type Theme = 'light' | 'dark'
const themeKey = 'phishing-training-theme'

export function getPreferredTheme(): Theme {
    try {
        const saved = readBrowserStorage(themeKey)
        if (saved === 'light' || saved === 'dark') return saved
    } catch {
        // The theme still works when browser storage is unavailable.
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function applyTheme(theme: Theme): void {
    document.documentElement.dataset.theme = theme
}

export function saveTheme(theme: Theme): void {
    applyTheme(theme)
    try {
        writeBrowserStorage(themeKey, theme)
    } catch {
        // Keep the selected theme for this visit even if it cannot be saved.
    }
}
