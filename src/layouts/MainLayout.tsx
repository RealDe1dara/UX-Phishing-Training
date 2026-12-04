import {useEffect, useRef, type ComponentProps, type ReactNode} from 'react'
import {Notification} from '../components/index'
import {Header} from './Header'
import './MainLayout.css'

export function MainLayout({
    locationKey,
    storageUnavailable,
    children,
    overlays,
    ...navigation
}: ComponentProps<typeof Header> & {
    locationKey: string
    storageUnavailable: boolean
    children: ReactNode
    overlays: ReactNode
}) {
    const mainRef = useRef<HTMLElement>(null)
    // Moving focus makes screen changes discoverable to keyboard/screen-reader users.
    useEffect(() => {
        const heading = mainRef.current?.querySelector('h1')
        heading?.setAttribute('tabindex', '-1')
        heading?.focus()
        window.scrollTo(0, 0)
    }, [locationKey])
    return (
        <div className="app-shell">
            <a className="skip-link" href="#main-content">
                Preskočiť na obsah
            </a>
            <Header {...navigation} />
            <main id="main-content" ref={mainRef} tabIndex={-1}>
                {storageUnavailable && (
                    <Notification tone="warning" role="status" className="storage-notice">
                        Priebeh sa v tomto prehliadači nepodarilo uložiť. Po obnovení stránky sa
                        môže stratiť.
                    </Notification>
                )}
                {children}
            </main>
            {overlays}
        </div>
    )
}
