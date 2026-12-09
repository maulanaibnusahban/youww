import { Ticket, TrainFront } from 'lucide-react'
import { journey } from '../data/journey.js'

const { ticket } = journey

export function TicketCard({ className = '' }) {
  return (
    <aside className={`ticket isolate grid grid-cols-[minmax(0,1fr)_3.5rem] bg-paper text-ink shadow-ticket sm:grid-cols-[minmax(0,1fr)_4.25rem] ${className}`} aria-label={ticket.title}>
      <div className="min-w-0 px-3 py-3 sm:px-5 sm:py-4">
        <p className="flex items-center gap-2 font-display text-[clamp(1.375rem,3vw,1.875rem)] leading-none font-semibold">
          <Ticket className="size-[.7em] shrink-0" strokeWidth={1.4} aria-hidden="true" />
          {ticket.title}
        </p>
        <dl className="mt-3 grid grid-cols-2 gap-x-2 gap-y-2 border-t border-line pt-2">
          {[ticket.passenger, ticket.destination, ticket.travelClass, ticket.note].map(({ label, value }, index) => (
            <div key={label} className={index === 0 || index === 3 ? 'col-span-2' : ''}>
              <dt className="ticket-label text-muted">{label}</dt>
              <dd className={`text-[.8rem] leading-snug font-semibold ${index === 3 ? 'italic' : ''}`}>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="ticket-stub relative flex flex-col items-center justify-center gap-4 border-l border-dashed border-line px-1" aria-hidden="true">
        <TrainFront className="size-6 sm:size-7" strokeWidth={1.25} />
        <span className="ticket-barcode h-7 w-7 sm:w-9" />
      </div>
    </aside>
  )
}
