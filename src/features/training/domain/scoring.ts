import type {Answers, Situation} from '../types/training.ts'
import {isAnswer} from './answer.ts'

export const PASS_RATIO = 0.8
export function evaluateTest(situations: Situation[], answers: Answers) {
    const answered = situations.filter(({id}) => isAnswer(answers[id])).length
    const mistakes = situations.filter(({id, correct}) => answers[id] !== correct)
    const score = situations.length - mistakes.length
    const required = Math.ceil(situations.length * PASS_RATIO)
    return {
        answered,
        score,
        required,
        mistakes,
        total: situations.length,
        complete: answered === situations.length,
        passed: answered === situations.length && score >= required,
        percent: situations.length ? Math.round((score / situations.length) * 100) : 0,
    }
}
