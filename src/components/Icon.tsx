import type {SVGProps} from 'react'
import './Icon.css'

const paths = {
    shield: 'M12 3 4 6v6c0 4.5 8 9 8 9s8-4.5 8-9V6l-8-3Zm-3 9 2 2 4-4',
    help: 'M9.1 9a3 3 0 0 1 5.8 1c0 2-3 2-3 4m.1 3h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Z',
    check: 'm5 12 4 4L19 6',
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
