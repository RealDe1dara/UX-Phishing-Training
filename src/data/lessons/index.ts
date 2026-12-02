import { basics } from './lesson01-basics.ts'
import { suspiciousSenders } from './lesson02-suspiciousSenders.ts'
import { urgency } from './lesson03-urgency.ts'
import { fakeLinks } from './lesson04-fakeLinks.ts'
import { attachments } from './lesson05-attachments.ts'
import { parcels } from './lesson06-parcels.ts'
import { banking } from './lesson07-banking.ts'
import { advanced } from './lesson08-advanced.ts'

// Lesson and case IDs are stable persistence keys. Keep them when editing or reordering content.
export const lessons = [
  basics,
  suspiciousSenders,
  urgency,
  fakeLinks,
  attachments,
  parcels,
  banking,
  advanced,
]
