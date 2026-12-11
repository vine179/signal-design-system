import { useEffect, useState } from 'react'
import { Asterisk, CloseIcon, MenuIcon } from './Icons'

const links = [
  { label: 'Product', href: '/product' },
  { label: 'How it works', href: '/how-it-works' },
  { label: 'Runtime', href: '/runtime' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'Docs', href: '/docs' },
]

function isActive(path: string, href: string) {
  if (href === '/') return path === '/'
  return path === href || path.startsWith(`${href}/`)
}

export function Nav({ path }: { path: string }) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <header className="sticky top-0 z-50 border-b border-rule bg-paper">
      <div className="row">
        <div className="rail" aria-hidden="true" />

        <div className="col">
          <div className="flex h-[68px] items-center justify-between px-[clamp(12px,1.6vw,24px)]">
            <a
              href="/"
              className="group flex items-center gap-[9px]"
              aria-label="Signal home"
            >
              <Asterisk
                size={19}
                className="text-ink transition-transform duration-500 group-hover:rotate-90"
              />
              <span className="text-[17px] font-medium tracking-[-0.03em]">
                Signal
              </span>
            </a>

            <nav
              className="absolute left-1/2 hidden -translate-x-1/2 min-[900px]:block"
              aria-label="Main"
            >
              <div className="flex items-center gap-[clamp(16px,1.7vw,30px)]">
                {links.map((link) => {
                  const active = isActive(path, link.href)
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      aria-current={active ? 'page' : undefined}
                      className={`nav-link micro relative transition-colors ${
                        active ? 'text-ink' : 'text-ink-soft hover:text-ink'
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span
                          className="absolute -top-[5px] -right-[7px] size-[3px] bg-orange"
                          aria-hidden="true"
                        />
                      )}
                    </a>
                  )
                })}
              </div>
            </nav>

            <div className="flex items-center gap-2">
              <span className="hidden sm:block">
                <a
                  href="/pricing"
                  className="btn btn-ghost micro px-[clamp(12px,1vw,16px)] py-[9px] text-ink"
                >
                  Start free
                </a>
              </span>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                className="flex size-9 items-center justify-center border border-rule text-ink min-[900px]:hidden"
                aria-expanded={open}
                aria-controls="mobile-nav"
                aria-label={open ? 'Close menu' : 'Open menu'}
              >
                {open ? <CloseIcon /> : <MenuIcon />}
              </button>
            </div>
          </div>
        </div>

        <div className="rail" aria-hidden="true" />
      </div>

      <div
        id="mobile-nav"
        className={`overflow-hidden border-t border-rule bg-paper transition-[max-height,opacity] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] min-[900px]:hidden ${
          open ? 'max-h-[420px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="row" aria-label="Mobile">
          <div className="rail" aria-hidden="true" />
          <div className="col">
            <ul className="px-[clamp(12px,1.6vw,24px)] py-3">
              {links.map((link) => {
                const active = isActive(path, link.href)
                return (
                  <li key={link.label} className="border-b border-rule/70 last:border-0">
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? 'page' : undefined}
                      className={`micro flex items-center justify-between py-3.5 hover:text-ink ${
                        active ? 'text-orange-text' : 'text-ink-soft'
                      }`}
                    >
                      {link.label}
                      <span aria-hidden="true">{active ? '●' : '↗'}</span>
                    </a>
                  </li>
                )
              })}
              <li className="pt-3 pb-2">
                <a
                  href="/pricing"
                  onClick={() => setOpen(false)}
                  className="btn btn-dark micro w-full justify-center"
                >
                  Start free
                </a>
              </li>
            </ul>
          </div>
          <div className="rail" aria-hidden="true" />
        </nav>
      </div>
    </header>
  )
}
