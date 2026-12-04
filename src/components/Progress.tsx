import './Progress.css'

export function Progress({value, label}: {value: number; label: string}) {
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
                <div
                    className="progress-fill"
                    style={{width: `${Math.max(0, Math.min(100, value))}%`}}
                />
            </div>
        </div>
    )
}
