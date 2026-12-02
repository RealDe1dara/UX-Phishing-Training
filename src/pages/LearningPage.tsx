import type {ComponentProps} from 'react'
import {LearningSession} from '../features/training/index'

export function LearningPage(props: ComponentProps<typeof LearningSession>) {
    return <LearningSession {...props} />
}
