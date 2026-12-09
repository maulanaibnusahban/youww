export function AccentText({ text, accent }) {
  const start = accent ? text.lastIndexOf(accent) : -1

  if (start < 0) return text

  return (
    <>
      {text.slice(0, start)}<em className="font-medium">{accent}</em>{text.slice(start + accent.length)}
    </>
  )
}

export function Heading({ id, text, accent, className = '' }) {
  return (
    <h2 id={id} className={`text-heading font-display font-medium text-balance ${className}`}>
      <AccentText text={text} accent={accent} />
    </h2>
  )
}
