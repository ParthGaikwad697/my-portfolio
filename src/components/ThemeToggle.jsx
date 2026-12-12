export default function ThemeToggle({ theme, themes, onSelect, onCycle }) {
  const current = themes.find((item) => item.id === theme) || themes[0]

  return (
    <div className="inline-flex items-center gap-1.5 rounded-full border border-line bg-panel px-2 py-1.5">
      <button
        type="button"
        onClick={onCycle}
        className="hidden text-[0.65rem] font-semibold uppercase tracking-wide text-fog transition hover:text-paper sm:inline"
        aria-label={`Theme: ${current.label}. Click to cycle`}
        title="Cycle themes"
      >
        {current.label}
      </button>
      <div className="flex items-center gap-1" role="group" aria-label="Theme options">
        {themes.map((item) => {
          const active = item.id === theme
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item.id)}
              className={`relative h-5 w-5 rounded-full border transition ${
                active ? 'border-copper scale-110' : 'border-line/80 hover:border-fog'
              }`}
              style={{ background: item.swatch, boxShadow: active ? `0 0 0 2px ${item.accent}55` : 'none' }}
              aria-label={`${item.label} theme`}
              aria-pressed={active}
              title={item.label}
            >
              <span
                className="absolute inset-[3px] rounded-full"
                style={{ background: item.accent, opacity: active ? 1 : 0.55 }}
              />
            </button>
          )
        })}
      </div>
    </div>
  )
}
