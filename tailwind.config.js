export default {
  theme: {
    extend: {
      colors: {
        paper: 'var(--surface-paper)',
        ink: 'var(--color-ink)',
        night: 'var(--surface-night)',
        muted: 'var(--color-muted)',
        silver: 'var(--color-silver)',
        line: 'var(--border-paper)',
        'line-night': 'var(--border-night)',
        placeholder: 'var(--surface-placeholder)',
        'placeholder-icon': 'var(--ink-placeholder)',
      },
      fontFamily: {
        display: ['var(--font-heading)'],
        body: ['var(--font-copy)'],
        hand: ['var(--font-signature)'],
      },
      fontSize: {
        heading: ['var(--type-heading)', { lineHeight: '.98', letterSpacing: '-.043em' }],
        'copy-display': ['var(--type-copy-display)', { lineHeight: '1.28' }],
      },
      spacing: {
        gutter: 'var(--page-gutter)',
        section: 'var(--section-inset)',
      },
      maxWidth: { site: 'var(--content-width)' },
      borderRadius: { photo: 'var(--media-radius)' },
      boxShadow: { ticket: '0 .625rem 2rem rgb(0 0 0 / .16)' },
      transitionDuration: { quick: 'var(--time-quick)', reveal: 'var(--time-reveal)' },
      transitionTimingFunction: { reveal: 'var(--curve-reveal)' },
    },
  },
}
