import type {HTMLAttributes} from 'react'
import './Heading.css'

export function Heading({
    level = 1,
    className = '',
    children,
    ...props
}: HTMLAttributes<HTMLHeadingElement> & {level?: 1 | 2 | 3}) {
    const Tag = `h${level}` as const
    return (
        <Tag className={`sds-heading sds-heading--${level} ${className}`} {...props}>
            {children}
        </Tag>
    )
}
