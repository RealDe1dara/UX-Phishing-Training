import type {ButtonHTMLAttributes} from 'react'

export function Button({
    variant = 'primary',
    className = '',
    type = 'button',
    ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
    variant?: 'primary' | 'subtle'
}) {
    return (
        <button
            type={type}
            className={`sds-button sds-button--${variant} ${className}`}
            {...props}
        />
    )
}
