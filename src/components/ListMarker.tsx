import {FaCheck} from 'react-icons/fa6'
import './ListMarker.css'

export function ListMarker({number, complete = false}: {number: number; complete?: boolean}) {
    return (
        <span
            className={`list-marker ${complete ? 'list-marker--complete' : ''}`}
            aria-hidden="true"
        >
            {complete ? <FaCheck size={18} aria-hidden="true" focusable="false" /> : number}
        </span>
    )
}
