import type {ReactNode} from 'react'
import {FaChartBar, FaQuestion} from 'react-icons/fa'
import {Button} from '../components/index'
import './Header.css'

export function Header({
    active,
    onHome,
    onTest,
    onHelp,
    onStatistics,
    tools,
    themeControl,
}: {
    active: 'learning' | 'test'
    onHome: () => void
    onTest: () => void
    onHelp: () => void
    onStatistics: () => void
    tools?: ReactNode
    themeControl?: ReactNode
}) {
    return (
        <header className={`app-header ${tools ? 'app-header--tools' : ''}`}>
            <nav aria-label="Hlavná navigácia">
                <Button
                    aria-current={active === 'learning' ? 'page' : undefined}
                    className={active === 'learning' ? 'nav-active' : ''}
                    variant="subtle"
                    onClick={onHome}
                >
                    Školenie phishingu
                </Button>
                <Button
                    aria-current={active === 'test' ? 'page' : undefined}
                    className={active === 'test' ? 'nav-active' : ''}
                    variant="subtle"
                    onClick={onTest}
                >
                    Záverečný test
                </Button>
            </nav>
            <div className="header-actions">
                {tools}
                <Button
                    className="header-icon-button"
                    variant="subtle"
                    aria-label="Otvoriť štatistiky"
                    title="Štatistiky"
                    onClick={onStatistics}
                >
                    <FaChartBar size={24} aria-hidden="true" focusable="false" />
                </Button>
                {themeControl}
                <Button
                    className="header-icon-button"
                    variant="subtle"
                    aria-label="Otvoriť pomoc"
                    onClick={onHelp}
                >
                    <span className="header-help-icon" aria-hidden="true">
                        <FaQuestion size={12} focusable="false" />
                    </span>
                </Button>
            </div>
        </header>
    )
}
