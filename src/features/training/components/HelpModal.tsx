import {Heading, Modal} from '../../../components/index'
import './HelpModal.css'

export function HelpModal({onClose}: {onClose: () => void}) {
    return (
        <Modal
            closeOnEscape={false}
            label="Ako školenie funguje"
            onClose={onClose}
            className="help-modal"
        >
            <Heading level={2}>Ako školenie funguje</Heading>
            <Heading level={3}>1. Lekcie</Heading>
            <p>Pozriete si príklad správy a zistíte, podľa čoho ju rozpoznať.</p>
            <Heading level={3}>2. Situácie</Heading>
            <p>Vyskúšate si rozhodnúť, či je správa phishing.</p>
            <Heading level={3}>3. Záverečný test</Heading>
            <p>Po dokončení lekcií si overíte, čo ste sa naučili.</p>
            <Heading level={3}>Rýchle tipy</Heading>
            <ul>
                <li>Skontrolujte odosielateľa.</li>
                <li>Neklikajte na odkazy v neočakávaných správach.</li>
                <li>Nezadávajte údaje karty po výzve na rýchlu platbu.</li>
            </ul>
        </Modal>
    )
}
