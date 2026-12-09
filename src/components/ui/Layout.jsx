export function Container({ as: Tag = 'div', className = '', ...props }) {
  return <Tag className={`mx-auto w-full max-w-site px-gutter ${className}`} {...props} />
}

export function Section({ id, labelledBy, tone = 'paper', className = '', ...props }) {
  const palette = {
    paper: 'bg-paper text-ink',
    white: 'bg-white text-ink',
    night: 'bg-night text-white',
  }

  return (
    <section
      id={id}
      data-tone={tone}
      aria-labelledby={labelledBy}
      className={`relative ${palette[tone]} ${className}`}
      {...props}
    />
  )
}
