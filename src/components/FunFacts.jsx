import { CalendarDays, Flame, Hourglass, Orbit } from 'lucide-react'
import { journey } from '../data/journey.js'
import { Heading } from './ui/Heading.jsx'
import { Container, Section } from './ui/Layout.jsx'
import { ScrollReveal } from './ui/ScrollReveal.jsx'

const icons = [Orbit, Flame, Hourglass, CalendarDays]
const { facts } = journey

export function FunFacts() {
  return (
    <Section id="fakta" labelledBy="facts-title">
      <Container className="py-section">
        <ScrollReveal className="mb-8 sm:mb-12">
          <Heading id="facts-title" text={facts.title} accent={facts.accent} />
        </ScrollReveal>
        <ul className="grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {facts.items.map((fact, index) => {
            const Icon = icons[index % icons.length]

            return (
              <li key={fact} className="group flex bg-paper transition-colors duration-reveal hover:bg-white">
                <ScrollReveal className="w-full p-5 sm:p-6 xl:p-8" delay={index * 0.07} distance={24}>
                  <span className="mb-5 grid size-11 place-items-center rounded-full border border-line transition-colors duration-quick group-hover:border-ink group-hover:bg-ink group-hover:text-white sm:mb-7">
                    <Icon size={19} strokeWidth={1.35} aria-hidden="true" />
                  </span>
                  <p className="font-display text-copy-display font-semibold">{fact}</p>
                </ScrollReveal>
              </li>
            )
          })}
        </ul>
      </Container>
    </Section>
  )
}
