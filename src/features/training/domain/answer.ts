import type {Answer} from '../types/training.ts'

export const isAnswer = (value: unknown): value is Answer =>
    ['yes', 'no', 'unsure'].includes(value as string)
