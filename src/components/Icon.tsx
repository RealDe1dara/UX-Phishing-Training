import type {SVGProps} from 'react'
import './Icon.css'

const paths = {
    shield: 'M12 3 4 6v6c0 4.5 8 9 8 9s8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
    info: 'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    help: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4m.1 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    check: 'm5 12 4 4L19 6',
    cross: 'm6 6 12 12M18 6 6 18',
    chart: 'M4 20h16M7 16v-4m5 4V5m5 11V8',
}

export function Icon({
    name,
    className = '',
    ...props
}: SVGProps<SVGSVGElement> & {
    name: keyof typeof paths
}) {
    return (
        <svg
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={`ui-icon ${className}`}
            aria-hidden="true"
            focusable="false"
            {...props}
        >
            <path d={paths[name]} />
        </svg>
    )
}
