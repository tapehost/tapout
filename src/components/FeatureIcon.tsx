type FeatureIconProps = {
  name: 'lanes' | 'checkpoint' | 'version' | 'handoff'
}

export function FeatureIcon({ name }: FeatureIconProps) {
  switch (name) {
    case 'lanes':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <rect x="4" y="8" width="32" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="17" width="20" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="4" y="26" width="28" height="6" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      )
    case 'checkpoint':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <circle cx="20" cy="20" r="14" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M14 20l4 4 8-10"
            stroke="#e85d3a"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )
    case 'version':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path d="M12 12h16v8H12z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M16 20h16v8H16z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M20 28h8v4H20z" fill="#3d9b8f" fillOpacity="0.6" />
        </svg>
      )
    case 'handoff':
      return (
        <svg viewBox="0 0 40 40" fill="none" aria-hidden="true">
          <path
            d="M10 24l10-14 10 14H10z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M20 10v20" stroke="#e85d3a" strokeWidth="1.5" />
        </svg>
      )
  }
}