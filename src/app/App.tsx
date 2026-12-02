import {MainLayout} from '../layouts/MainLayout'
import {AppOverlays} from './components/AppOverlays'
import {AppScreens} from './components/AppScreens'
import {useAppController} from './hooks/useAppController'

export default function App() {
    const {screen, dialog, layoutProps} = useAppController()
    return (
        <MainLayout {...layoutProps} overlays={<AppOverlays dialog={dialog} />}>
            <AppScreens screen={screen} />
        </MainLayout>
    )
}
