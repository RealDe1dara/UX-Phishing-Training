import type {HTMLAttributes} from 'react'
import './Notification.css'

export function Notification({
    tone = 'positive',
    className = '',
    ...props
}: HTMLAttributes<HTMLDivElement> & {
    tone?: 'positive' | 'danger' | 'warning' | 'neutral'
}) {
    return <div className={`sds-notification sds-notification--${tone} ${className}`} {...props} />
}
