import type {ComponentProps} from 'react'
import {MistakeReview} from '../features/training/index'

export function ReviewPage(props: ComponentProps<typeof MistakeReview>) {
    return <MistakeReview {...props} />
}
