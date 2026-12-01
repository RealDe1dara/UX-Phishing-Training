import type { Situation } from '../domain/types'

export const parcelSms: Omit<Situation, 'id' | 'title'> = {
  type: 'SMS',
  sender: '+421 950 123 456',
  body: [
    'Slovenská pošta: Váš balík nemohol byť doručený.',
    'Pre opätovné doručenie uhraďte poplatok 1,99 € do 24 hodín.',
    'Potvrďte adresu a údaje platobnej karty: https://balik-overenie.example/balik',
    'Ak údaje nepotvrdíte, zásielku vrátime odosielateľovi.',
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
    'Dôveryhodný prepravca nežiada údaje platobnej karty cez skrátený odkaz v nečakanej SMS.',
}
