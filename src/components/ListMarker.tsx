import {Icon} from './Icon'

export function ListMarker({number, complete = false}: {number: number; complete?: boolean}) {
    return (
        <span
            className={`list-marker ${complete ? 'list-marker--complete' : ''}`}
            aria-hidden="true"
        >
            {complete ? <Icon name="check" /> : number}
        </span>
    )
}
