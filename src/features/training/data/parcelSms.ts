import type {Situation} from '../types/training.ts'

export const parcelSms: Omit<Situation, 'id' | 'title'> = {
    type: 'SMS',
    sender: '+421 950 123 456',
    body: [
        'Upozornenie k zásielke SK482915: pri dnešnom pokuse o doručenie nebolo možné odovzdať balík príjemcovi. Zásielka je dočasne uložená v triediacom centre.',
        'Slovenská pošta: Váš balík nemohol byť doručený.',
        'Pre opätovné doručenie uhraďte poplatok 1,99 € do 24 hodín.',
        'Potvrďte adresu a údaje platobnej karty: https://balik-overenie.example/balik',
        'Ak údaje nepotvrdíte, zásielku vrátime odosielateľovi.',
        'Po prijatí platby balík zaradíme do najbližšieho rozvozu. Bez dokončenia overenia do uvedeného termínu sa rezervácia doručenia zruší. Táto SMS bola odoslaná automaticky.',
    ],
    emphasis: [
        'uhraďte poplatok 1,99 € do 24 hodín',
        'údaje platobnej karty',
        'https://balik-overenie.example/balik',
    ],
    correct: 'yes',
    signals: [
        'Neznáme číslo namiesto overeného odosielateľa.',
        'Odkaz balik-overenie.example nepatrí Slovenskej pošte.',
        'Nátlak na platbu do 24 hodín.',
        'Požiadavka na údaje platobnej karty.',
    ],
    explanation:
        'Dôveryhodný prepravca nežiada údaje platobnej karty cez neoverený odkaz v nečakanej SMS.',
}
