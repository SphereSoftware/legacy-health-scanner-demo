import { useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation } from 'react-router';
import { ButtonLink, SampleDataLabel, SiteFooter, SiteHeader, Wordmark } from '@lhs/ui';
import { links } from './config/links';

const NAV = [
  { to: '/score', label: 'Health score' },
  { to: '/findings', label: 'Findings' },
  { to: '/preview', label: 'Preview' },
  { to: '/report', label: 'Full report' },
  { to: '/about', label: 'How it works' },
];

/** Sets the page title and moves focus to the main heading after navigation. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Legacy Health Scanner demo`;
  }, [title]);
}

export function Layout() {
  const location = useLocation();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.querySelector<HTMLElement>('h1')?.focus();
  }, [location.pathname]);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded focus:bg-surface focus:p-2">
        Skip to content
      </a>
      <SiteHeader
        homeLink={<Link to="/" className="no-underline" aria-label="Legacy Health Scanner demo, home"><Wordmark /></Link>}
        badge={<SampleDataLabel />}
        action={<ButtonLink href={links.requestAccess} external>Request access</ButtonLink>}
        nav={
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {NAV.map((n) => (
                <li key={n.to}>
                  <NavLink
                    to={n.to}
                    className={({ isActive }) => `no-underline hover:underline ${isActive ? 'font-semibold text-ink' : 'text-ink-muted'}`}
                  >
                    {n.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
        }
      />
      <main id="main" ref={main} className="mx-auto w-full max-w-6xl flex-1 px-4 py-8 sm:px-6 sm:py-12">
        <Outlet />
      </main>
      <SiteFooter>
        <p>
          Demo with sample data. Harborline Supplies is a fictional company, and every system and finding
          shown is made up. The scanner is not in this repository; it is available on request.
        </p>
        <p>
          © Sphere Inc. Product names belong to their owners. No endorsement is implied.{' '}
          <a href={links.privacy} target="_blank" rel="noopener noreferrer">Privacy</a>
        </p>
      </SiteFooter>
      <ScrollRestoration />
    </div>
  );
}

export function PageHeading({ title, lead, eyebrow }: { title: string; lead?: string; eyebrow?: string }) {
  usePageTitle(title);
  return (
    <div className="mb-8 max-w-3xl">
      {eyebrow && <p className="font-accent text-lg italic text-ink-muted">{eyebrow}</p>}
      <h1 tabIndex={-1} className="text-3xl font-semibold tracking-tight outline-none sm:text-4xl">{title}</h1>
      {lead && <p className="mt-3 text-lg text-ink-muted">{lead}</p>}
    </div>
  );
}
