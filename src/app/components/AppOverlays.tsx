import {HelpModal, ResultModal, StatisticsModal} from '../../features/training/index'
import type {AppOverlay} from '../types/appView'

export function AppOverlays({dialog}: {dialog: AppOverlay}) {
    if (!dialog) return null
    if (dialog.kind === 'statistics') return <StatisticsModal {...dialog.props} />
    if (dialog.kind === 'help') return <HelpModal {...dialog.props} />
    return <ResultModal {...dialog.props} />
}
