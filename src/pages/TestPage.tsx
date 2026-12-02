import type {ComponentProps} from 'react'
import {TestSession} from '../features/training/index'

export function TestPage(props: ComponentProps<typeof TestSession>) {
    return <TestSession {...props} />
}
