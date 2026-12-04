import {Button, Icon} from '../components/index'
import './Header.css'

export function Header({
    active,
    onHome,
    onTest,
    onHelp,
}: {
    active: 'learning' | 'test'
    onHome: () => void
    onTest: () => void
    onHelp: () => void
}) {
    return (
        <header className="app-header">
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
            <Button
                className="help-button"
                variant="subtle"
                aria-label="Otvoriť pomoc"
                onClick={onHelp}
            >
                <Icon name="help" />
            </Button>
        </header>
    )
}
