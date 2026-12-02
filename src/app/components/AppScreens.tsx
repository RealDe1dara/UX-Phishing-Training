import {HomePage} from '../../pages/HomePage'
import {LearningPage} from '../../pages/LearningPage'
import {ReviewPage} from '../../pages/ReviewPage'
import {TestPage} from '../../pages/TestPage'
import type {AppScreen} from '../types/appView'

export function AppScreens({screen}: {screen: AppScreen}) {
    switch (screen.page) {
        case 'home':
            return <HomePage {...screen.props} />
        case 'learning':
            return <LearningPage {...screen.props} />
        case 'test':
            return <TestPage {...screen.props} />
        case 'review':
            return <ReviewPage {...screen.props} />
        case 'empty':
            return null
    }
}
