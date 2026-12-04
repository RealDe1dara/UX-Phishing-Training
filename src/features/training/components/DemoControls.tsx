import {useEffect, useRef} from 'react'
import {Button} from '../../../components/index'
import {demoScenarios} from '../data/demoScenarios'
import type {DemoScenario} from '../types/demo'
import './DemoControls.css'

export function DemoControls({
    scenario,
    onSelect,
    onExit,
}: {
    scenario: DemoScenario | null
    onSelect: (scenario: DemoScenario) => void
    onExit: () => void
}) {
    const ref = useRef<HTMLDetailsElement>(null)
    const close = () => {
        ref.current?.removeAttribute('open')
        ref.current?.querySelector('summary')?.focus()
    }
    useEffect(() => {
        const onPointer = (event: PointerEvent) => {
            if (event.target instanceof Node && !ref.current?.contains(event.target))
                ref.current?.removeAttribute('open')
        }
        const onKey = (event: KeyboardEvent) => {
            if (event.key === 'Escape' && ref.current?.open) {
                ref.current.removeAttribute('open')
                ref.current.querySelector('summary')?.focus()
                event.stopPropagation()
            }
        }
        document.addEventListener('pointerdown', onPointer)
        document.addEventListener('keydown', onKey)
        return () => {
            document.removeEventListener('pointerdown', onPointer)
            document.removeEventListener('keydown', onKey)
        }
    }, [])
    return (
        <details className="demo-controls" ref={ref}>
            <summary>
                Testovanie
                {scenario && <span className="demo-controls__badge">Demo</span>}
            </summary>
            <div className="demo-controls__panel" role="region" aria-label="Scenáre na prezentáciu">
                <strong>Scenáre na prezentáciu</strong>
                <p>Demo je dočasné. Váš uložený postup zostane zachovaný.</p>
                <div className="demo-controls__options">
                    {demoScenarios.map((preset) => (
                        <Button
                            key={preset.id}
                            variant="subtle"
                            aria-pressed={scenario === preset.id}
                            onClick={() => {
                                close()
                                onSelect(preset.id)
                            }}
                        >
                            <strong>{preset.label}</strong>
                            <span>{preset.description}</span>
                        </Button>
                    ))}
                </div>
                {scenario && (
                    <Button
                        onClick={() => {
                            close()
                            onExit()
                        }}
                    >
                        Ukončiť demo
                    </Button>
                )}
            </div>
        </details>
    )
}
