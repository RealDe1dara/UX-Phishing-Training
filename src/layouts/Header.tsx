import type {ReactNode} from 'react'
import {Button, Icon} from '../components/index'
import './Header.css'

export function Header({
    active,
    onHome,
    onTest,
    onHelp,
    tools,
}: {
    active: 'learning' | 'test'
    onHome: () => void
    onTest: () => void
    onHelp: () => void
    tools?: ReactNode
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
                    className="help-button"
                    variant="subtle"
                    aria-label="Otvoriť pomoc"
                    onClick={onHelp}
                >
                    <Icon name="help" />
                </Button>
            </div>
        </header>
    )
}
