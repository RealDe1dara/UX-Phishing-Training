import {useState} from 'react'

type View =
    | {page: 'home'}
    | {page: 'learning'; id: number}
    | {page: 'test'; id: number | null}
    | {page: 'review'; index: number}
type Overlay = 'help' | 'incomplete' | 'result' | null

export function useAppNavigation({
    onRestartTest,
    mistakeCount,
}: {
    onRestartTest: () => void
    mistakeCount: number
}) {
    const [view, setView] = useState<View>({page: 'home'})
    const [overlay, setOverlay] = useState<Overlay>(null)
    const navigate = (next: View) => {
        setOverlay(null)
        setView(next)
    }
    const goHome = () => navigate({page: 'home'})
    const restartTest = () => {
        onRestartTest()
        navigate({page: 'test', id: null})
    }
    const startReview = () => {
        if (mistakeCount) navigate({page: 'review', index: 0})
        else goHome()
    }
    return {view, overlay, setOverlay, navigate, goHome, restartTest, startReview}
}
