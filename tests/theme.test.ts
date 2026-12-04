import assert from 'node:assert/strict'
import {test} from 'node:test'
import {applyTheme, getPreferredTheme, saveTheme} from '../src/services/themePreference.ts'

test('theme uses saved preferences, falls back to system settings, and tolerates blocked storage', (t) => {
    const globals = ['window', 'document', 'localStorage'] as const
    const original = globals.map((key) => Object.getOwnPropertyDescriptor(globalThis, key))
    t.after(() => {
        globals.forEach((key, index) => {
            const descriptor = original[index]
            if (descriptor) Object.defineProperty(globalThis, key, descriptor)
            else Reflect.deleteProperty(globalThis, key)
        })
    })
    let saved: string | null = null
    let prefersDark = true
    let blocked = false
    const dataset: {theme?: string} = {}
    Object.defineProperties(globalThis, {
        window: {configurable: true, value: {matchMedia: () => ({matches: prefersDark})}},
        document: {configurable: true, value: {documentElement: {dataset}}},
        localStorage: {
            configurable: true,
            value: {
                getItem: () => {
                    if (blocked) throw new Error('Storage unavailable')
                    return saved
                },
                setItem: (key: string, value: string) => {
                    assert.equal(key, 'phishing-training-theme')
                    if (blocked) throw new Error('Storage unavailable')
                    saved = value
                },
            },
        },
    })
    assert.equal(getPreferredTheme(), 'dark')
    prefersDark = false
    assert.equal(getPreferredTheme(), 'light')
    saveTheme('dark')
    assert.equal(saved, 'dark')
    assert.equal(dataset.theme, 'dark')
    assert.equal(getPreferredTheme(), 'dark')
    saveTheme('light')
    prefersDark = true
    assert.equal(getPreferredTheme(), 'light')
    saved = 'invalid'
    assert.equal(getPreferredTheme(), 'dark')
    blocked = true
    assert.equal(getPreferredTheme(), 'dark')
    assert.doesNotThrow(() => saveTheme('light'))
    assert.equal(dataset.theme, 'light')
    applyTheme('dark')
    assert.equal(dataset.theme, 'dark')
})
