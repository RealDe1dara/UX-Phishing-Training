import type {ComponentProps} from 'react'
import {LessonList} from '../features/training/index'

export function HomePage(props: ComponentProps<typeof LessonList>) {
    return <LessonList {...props} />
}
