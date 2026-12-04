import type {ComponentProps} from 'react'
import type {HelpModal, ResultModal, StatisticsModal} from '../../features/training/index'
import type {HomePage} from '../../pages/HomePage'
import type {LearningPage} from '../../pages/LearningPage'
import type {ReviewPage} from '../../pages/ReviewPage'
import type {TestPage} from '../../pages/TestPage'

export type AppScreen =
    | {page: 'home'; props: ComponentProps<typeof HomePage>}
    | {page: 'learning'; props: ComponentProps<typeof LearningPage>}
    | {page: 'test'; props: ComponentProps<typeof TestPage>}
    | {page: 'review'; props: ComponentProps<typeof ReviewPage>}
    | {page: 'empty'}

export type AppOverlay =
    | {kind: 'help'; props: ComponentProps<typeof HelpModal>}
    | {kind: 'result'; props: ComponentProps<typeof ResultModal>}
    | {kind: 'statistics'; props: ComponentProps<typeof StatisticsModal>}
    | null
