import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from 'react'

export function Button({
  variant = 'primary',
  className = '',
  type = 'button',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'subtle'
}) {
  return (
    <button type={type} className={`sds-button sds-button--${variant} ${className}`} {...props} />
  )
}

export function Heading({
  level = 1,
  className = '',
  children,
  ...props
}: HTMLAttributes<HTMLHeadingElement> & { level?: 1 | 2 | 3 }) {
  const Tag = `h${level}` as const
  return (
    <Tag className={`sds-heading sds-heading--${level} ${className}`} {...props}>
      {children}
    </Tag>
  )
}

export function Card({ className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={`sds-card ${className}`} {...props} />
}

export function Notification({
  tone = 'positive',
  className = '',
  ...props
}: HTMLAttributes<HTMLDivElement> & {
  tone?: 'positive' | 'danger' | 'warning' | 'neutral'
}) {
  return <div className={`sds-notification sds-notification--${tone} ${className}`} {...props} />
}

export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div className="progress-group">
      <span>{label}</span>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(Math.max(0, Math.min(100, value)))}
      >
        <div className="progress-fill" style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
      </div>
    </div>
  )
}

export function StatusPill({ children }: { children: ReactNode }) {
  return <span className="status-pill">{children}</span>
}
