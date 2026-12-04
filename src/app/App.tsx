import {DemoControls} from '../features/training/index'
import {MainLayout} from '../layouts/MainLayout'
import {AppOverlays} from './components/AppOverlays'
import {AppScreens} from './components/AppScreens'
import {ThemeToggle} from './components/ThemeToggle'
import {useAppController} from './hooks/useAppController'

export default function App() {
    const {screen, dialog, layoutProps, demoProps} = useAppController()
    return (
        <MainLayout
            {...layoutProps}
            themeControl={<ThemeToggle />}
            tools={<DemoControls {...demoProps} />}
            overlays={<AppOverlays dialog={dialog} />}
        >
            <AppScreens screen={screen} />
        </MainLayout>
    )
}
