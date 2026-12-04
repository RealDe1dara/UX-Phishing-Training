import React from 'react'
import ReactDOM from 'react-dom/client'
import {applyTheme, getPreferredTheme} from '../services/themePreference'
import App from './App'
import './styles/index.css'

applyTheme(getPreferredTheme())

ReactDOM.createRoot(document.getElementById('root')!).render(
    <React.StrictMode>
        <App />
    </React.StrictMode>,
)
