import type { Metadata } from 'next'
import Portfolio from './Portfolio'

export const metadata: Metadata = {
  title: 'Hammad — UX/UI Designer',
  description: 'UX/UI designer crafting digital experiences that make complex things feel simple.',
}

export default function HomePage() {
  return <Portfolio />
}
