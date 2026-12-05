import type {DemoScenario} from '../../features/training/index'
import {
    createSession,
    evaluateTest,
    isTestUnlocked,
    lessons,
    testSituations,
    useTraining,
    visitLessonCase,
} from '../../features/training/index'
import type {AppOverlay, AppScreen} from '../types/appView'
import {useAppNavigation} from './useAppNavigation'

// Connect persistent training state to navigation; rendering stays in app components.
export function useAppController() {
    const {state, dispatch, storageUnavailable, demoScenario, startDemo, endDemo, resetProgress} =
        useTraining()
    const unlocked = isTestUnlocked(state, lessons)
    const result = evaluateTest(testSituations, state.testAnswers)
    const {
        view,
        overlay,
        setOverlay,
        navigate,
        goHome,
        restartTest,
        startReview,
        openStatistics,
        closeStatistics,
    } = useAppNavigation({
        onRestartTest: () => dispatch({type: 'restartTest'}),
        mistakeCount: result.mistakes.length,
    })
    const lesson =
        view.page === 'learning' ? lessons.find((lesson) => lesson.id === view.id) : undefined
    const session = lesson ? (state.sessions[lesson.id] ?? createSession()) : undefined
    const review = view.page === 'review' ? result.mistakes[view.index] : undefined
    const openTest = () => navigate({page: 'test', id: null})
    const closeOverlay = () => setOverlay(null)

    let screen: AppScreen = {page: 'empty'}
    if (view.page === 'home') {
        screen = {
            page: 'home',
            props: {
                completed: state.completedLessons,
                sessions: state.sessions,
                testPassed: state.testPassed,
                onOpenLesson: (lessonId, restart = false) => {
                    dispatch({type: 'openLesson', lessonId, restart})
                    navigate({page: 'learning', id: lessonId})
                },
            },
        }
    } else if (lesson && session) {
        screen = {
            page: 'learning',
            props: {
                lesson,
                session,
                onSession: (session) => dispatch({type: 'session', lessonId: lesson.id, session}),
                onBack: goHome,
                onComplete: () => {
                    dispatch({type: 'completeLesson', lessonId: lesson.id})
                    goHome()
                },
            },
        }
    } else if (view.page === 'test') {
        screen = {
            page: 'test',
            props: {
                unlocked,
                completedLessons: state.completedLessons.length,
                answers: state.testAnswers,
                testPassed: state.testPassed,
                situationId: view.id,
                onOpen: (id) => {
                    if (unlocked) navigate({page: 'test', id})
                },
                onAnswer: (id, answer) => {
                    dispatch({type: 'answerTest', id, answer})
                    openTest()
                },
                onBack: openTest,
                onRestart: restartTest,
                onSubmit: () => {
                    if (!unlocked) return
                    if (!result.complete) setOverlay('incomplete')
                    else {
                        dispatch({type: 'submitTest'})
                        setOverlay('result')
                    }
                },
            },
        }
    } else if (view.page === 'review' && review) {
        screen = {
            page: 'review',
            props: {
                situation: review,
                selected: state.testAnswers[review.id],
                isLast: view.index === result.mistakes.length - 1,
                onNext: () =>
                    view.index + 1 < result.mistakes.length
                        ? navigate({page: 'review', index: view.index + 1})
                        : goHome(),
                onRestart: restartTest,
            },
        }
    }

    let dialog: AppOverlay = null
    if (overlay === 'statistics') {
        dialog = {
            kind: 'statistics',
            props: {
                state,
                initialTab: view.page === 'home' || view.page === 'learning' ? 'learning' : 'test',
                demo: demoScenario !== null,
                onClose: closeStatistics,
                onResetProgress: () => {
                    resetProgress()
                    goHome()
                },
                onOpenLesson: (id) => {
                    const target = lessons.find((lesson) => lesson.id === id)
                    if (!target) return
                    dispatch({
                        type: 'session',
                        lessonId: id,
                        session: visitLessonCase(target, state.sessions[id] ?? createSession(), 0),
                    })
                    navigate({page: 'learning', id})
                },
            },
        }
    } else if (overlay === 'help') {
        dialog = {kind: 'help', props: {onClose: closeOverlay}}
    } else if (overlay === 'incomplete' || overlay === 'result') {
        dialog = {
            kind: 'result',
            props: {
                kind:
                    overlay === 'incomplete' ? 'incomplete' : result.passed ? 'success' : 'failure',
                answered: result.answered,
                score: result.score,
                total: result.total,
                required: result.required,
                perfect: result.mistakes.length === 0,
                onClose: closeOverlay,
                onStatistics: openStatistics,
                onHome: goHome,
                onRestart: restartTest,
                onPrimary: overlay === 'incomplete' ? openTest : startReview,
            },
        }
    }

    return {
        screen,
        dialog,
        demoProps: {
            scenario: demoScenario,
            onSelect: (scenario: DemoScenario) => {
                startDemo(scenario)
                const lesson = lessons.find((lesson) => lesson.id === 6) ?? lessons[0]
                navigate(
                    scenario === 'learning' && lesson
                        ? {page: 'learning', id: lesson.id}
                        : {page: 'test', id: null},
                )
            },
            onExit: () => {
                endDemo()
                goHome()
            },
        },
        layoutProps: {
            active:
                view.page === 'home' || view.page === 'learning'
                    ? ('learning' as const)
                    : ('test' as const),
            onHome: goHome,
            onTest: openTest,
            onHelp: () => setOverlay('help'),
            onStatistics: openStatistics,
            locationKey:
                JSON.stringify(view) +
                (session?.step ?? '') +
                (session?.index ?? '') +
                (demoScenario ?? ''),
            storageUnavailable,
        },
    }
}
