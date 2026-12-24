import { useEffect, useRef } from 'react';
import type { Platform } from '@lhs/contracts';
import { PLATFORMS } from '@lhs/contracts';
import { Link, NavLink, Outlet, ScrollRestoration, useLocation, useParams } from 'react-router';
import { ButtonLink, PLATFORM_LABELS, SampleDataLabel, SiteFooter, SiteHeader, Wordmark } from '@lhs/ui';
import { links } from './config/links';
import { DEFAULT_PLATFORM, isPlatform, platformPath, sampleFor } from './data';

/** The platform in the address, the default one on shared pages, or null for an unknown one. */
export function usePlatform(): Platform | null {
  const { platform } = useParams();
  if (platform === undefined) return DEFAULT_PLATFORM;
  return isPlatform(platform) ? platform : null;
}

/** Sets the page title. */
export function usePageTitle(title: string) {
  useEffect(() => {
    document.title = `${title} · Legacy Health Scanner demo`;
  }, [title]);
}

/** The same kind of page for another platform. A finding or category page leads to that list. */
function samePageFor(pathname: string, target: Platform): string {
  const [, first, page] = pathname.split('/');
  if (!first || !isPlatform(first)) return platformPath(target);
  if (page === 'findings' || page === 'categories') return platformPath(target, page === 'categories' ? 'score' : 'findings');
  return platformPath(target, page ?? '');
}

function PlatformBar({ platform }: { platform: Platform }) {
  const { pathname } = useLocation();
  const sample = sampleFor(platform);
  return (
    <div className="border-b border-surface-3 bg-surface-2">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-4 gap-y-2 px-4 py-2 text-sm sm:px-6">
        <p>
          <span className="text-ink-muted">Sample scan:</span>{' '}
          <strong>{sample.company.name}</strong> <span className="text-ink-muted">on {PLATFORM_LABELS[platform]}</span>
        </p>
        <nav aria-label="Platform" className="sm:ml-auto">
          <ul className="flex flex-wrap gap-1">
            {PLATFORMS.map((p) => (
              <li key={p}>
                <Link
                  to={samePageFor(pathname, p)}
                  aria-current={p === platform ? 'true' : undefined}
                  className={`rounded-pill px-3 py-1 no-underline ${p === platform ? 'bg-ink font-semibold text-white' : 'text-ink hover:bg-surface-3'}`}
                >
                  {PLATFORM_LABELS[p]}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

export function Layout() {
  const location = useLocation();
  // Read from the address, so the header follows the page even before the child route renders.
  const segment = location.pathname.split('/')[1];
  const platform = isPlatform(segment) ? segment : DEFAULT_PLATFORM;
  const onPlatformPage = isPlatform(segment) || location.pathname === '/';
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    main.current?.querySelector<HTMLElement>('h1')?.focus();
  }, [location.pathname]);

  const nav = [
    { to: platformPath(platform), label: 'Overview', end: true },
    { to: platformPath(platform, 'score'), label: 'Health score', end: false },
    { to: platformPath(platform, 'findings'), label: 'Findings', end: false },
    { to: platformPath(platform, 'preview'), label: 'Preview', end: false },
    { to: platformPath(platform, 'report'), label: 'Full report', end: false },
    { to: '/about', label: 'How it works', end: false },
  ];

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-10 focus:rounded focus:bg-surface focus:p-2">
        Skip to content
      </a>
      <SiteHeader
        homeLink={<Link to="/" className="no-underline" aria-label="Legacy Health Scanner demo, home"><Wordmark /></Link>}
        badge={<SampleDataLabel />}
        action={<ButtonLink href={links.requestAccess(platform)} external>Request access</ButtonLink>}
        nav={
          <nav aria-label="Main">
            <ul className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
              {nav.map((n) => (
                <li key={n.label}>
                  <NavLink
                    to={n.to}
                    end={n.end}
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
      {onPlatformPage && <PlatformBar platform={platform} />}
      <main id="main" ref={main} className="mx-auto w-full max-w-6xl flex-1 px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8">
        <Outlet />
      </main>
      <SiteFooter>
        <p>
          Demo with sample data. Alderwick Insurance, Quillmont Field Services, Marrowfield Foods and Tidelark Outdoor
          are fictional companies, and every system and finding shown is made up. The scanner is not in this
          repository; the preview is available on request.
        </p>
        <p>
          © Sphere Inc. Salesforce, Dynamics 365, SAP and NetSuite are trademarks of their owners. No endorsement is implied.{' '}
          <Link to="/privacy">Privacy</Link>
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
