import {Button, Heading, Modal, Notification} from '../../../components/index'
import './ResultModal.css'

export function ResultModal({
    kind,
    answered,
    score,
    total,
    required,
    perfect = false,
    onClose,
    onHome,
    onRestart,
    onPrimary,
    onStatistics,
}: {
    kind: 'success' | 'failure' | 'incomplete'
    answered: number
    score: number
    total: number
    required: number
    perfect?: boolean
    onClose: () => void
    onHome: () => void
    onRestart: () => void
    onPrimary: () => void
    onStatistics?: () => void
}) {
    const percent = Math.round((score / total) * 100)
    if (kind === 'incomplete') {
        return (
            <Modal label="Test nie je dokončený" onClose={onClose}>
                <Heading level={2}>Test nie je dokončený</Heading>
                <Notification tone="warning">
                    <strong>
                        Odpovedali ste na {answered} z {total} situácií.
                    </strong>
                    <span>Pred vyhodnotením odpovedzte na všetky situácie.</span>
                </Notification>
                <div className="modal-actions two">
                    <Button variant="subtle" onClick={onHome}>
                        Domov
                    </Button>
                    <Button variant="subtle" onClick={onRestart}>
                        Začať odznova
                    </Button>
                </div>
                <Button onClick={onPrimary}>Pokračovať v teste</Button>
            </Modal>
        )
    }
    const success = kind === 'success'
    return (
        <Modal label={success ? 'Výsledok testu' : 'Test ste nesplnili'} onClose={onClose}>
            <Heading level={2}>{success ? 'Výsledok testu' : 'Test ste nesplnili'}</Heading>
            <dl className="score-list">
                <div>
                    <dt>Správne odpovede:</dt>
                    <dd>
                        {score} z {total}
                    </dd>
                </div>
                <div>
                    <dt>Úspešnosť:</dt>
                    <dd className="score-percent">{percent}%</dd>
                </div>
            </dl>
            <Notification tone={success ? 'positive' : 'danger'}>
                <strong>
                    {success
                        ? 'Ukázali ste skvelú ostražitosť.'
                        : `Na úspešné splnenie treba aspoň ${required} správnych odpovedí.`}
                </strong>
                <span>
                    {success
                        ? 'Dosiahli ste požadovaný počet správnych odpovedí.'
                        : 'Skúste si situácie ešte raz prejsť a test zopakovať.'}
                </span>
            </Notification>
            <div className="modal-actions two">
                {!perfect && (
                    <Button variant="subtle" onClick={onHome}>
                        Domov
                    </Button>
                )}
                <Button variant="subtle" onClick={onRestart}>
                    Začať odznova
                </Button>
            </div>
            <Button onClick={perfect ? onHome : onPrimary}>
                {perfect ? 'Domov' : 'Pozrieť si chyby'}
            </Button>
            {onStatistics && (
                <Button variant="subtle" className="statistics-link" onClick={onStatistics}>
                    Podrobné štatistiky
                </Button>
            )}
        </Modal>
    )
}
