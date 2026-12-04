import {useEffect, useRef, type ReactNode} from 'react'
import {Button} from './Button'
import './Modal.css'

// Native modal dialogs provide focus containment and make the background inert.
export function Modal({
    label,
    onClose,
    closeOnEscape = true,
    children,
    className = '',
}: {
    label: string
    onClose: () => void
    closeOnEscape?: boolean
    children: ReactNode
    className?: string
}) {
    const ref = useRef<HTMLDialogElement>(null)
    useEffect(() => {
        const previous = document.activeElement as HTMLElement | null
        const dialog = ref.current!
        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        dialog.showModal()
        return () => {
            dialog.close()
            document.body.style.overflow = previousOverflow
            if (previous?.isConnected) previous.focus()
        }
    }, [])
    return (
        <dialog
            ref={ref}
            className={`modal ${className}`}
            aria-label={label}
            onCancel={(event) => {
                event.preventDefault()
                if (closeOnEscape) onClose()
            }}
        >
            <Button className="modal-close" variant="subtle" aria-label="Zavrieť" onClick={onClose}>
                ×
            </Button>
            {children}
        </dialog>
    )
}
