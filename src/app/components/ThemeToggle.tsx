import {useState} from 'react'
import {FaMoon, FaSun} from 'react-icons/fa'
import {Button} from '../../components/index'
import {getPreferredTheme, saveTheme, type Theme} from '../../services/themePreference'

export function ThemeToggle() {
    const [theme, setTheme] = useState<Theme>(getPreferredTheme)
    const label = theme === 'dark' ? 'Zapnúť svetlý režim' : 'Zapnúť tmavý režim'
    return (
        <Button
            className="header-icon-button"
            variant="subtle"
            aria-label={label}
            title={label}
            onClick={() => {
                const next = theme === 'dark' ? 'light' : 'dark'
                saveTheme(next)
                setTheme(next)
            }}
        >
            {theme === 'dark' ? (
                <FaSun size={20} aria-hidden="true" focusable="false" />
            ) : (
                <FaMoon size={20} aria-hidden="true" focusable="false" />
            )}
        </Button>
    )
}
