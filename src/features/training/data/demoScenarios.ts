import type {DemoScenario} from '../types/demo.ts'

export const demoScenarios: {id: DemoScenario; label: string; description: string}[] = [
    {
        id: 'learning',
        label: 'PP01 · Dokončenie lekcie',
        description: 'Posledná situácia lekcie 6; jej dokončenie odomkne test.',
    },
    {
        id: 'locked-test',
        label: 'Zamknutý test',
        description: 'Nový používateľ, ktorý ešte nedokončil lekcie.',
    },
    {id: 'test', label: 'Odomknutý test', description: 'Všetky lekcie hotové, test bez odpovedí.'},
    {
        id: 'incomplete',
        label: 'Neúplný test · 11/12',
        description: 'Jedna odpoveď chýba. Skúste test vyhodnotiť.',
    },
    {
        id: 'failure',
        label: 'PP02 · Neúspešný test · 9/12',
        description: 'Vyhodnoťte test a prejdite si tri nesprávne odpovede.',
    },
    {
        id: 'success',
        label: 'Úspešný test · 10/12',
        description: 'Vyhodnoťte test a skontrolujte úspešné dokončenie.',
    },
    {
        id: 'perfect',
        label: 'Bezchybný test · 12/12',
        description: 'Výsledok bez chýb s návratom domov.',
    },
]
