import type { RouteObject } from 'react-router';
import { Navigate } from 'react-router';
import { Layout } from './Layout';
import { About } from './pages/About';
import { Category } from './pages/Category';
import { FindingDetail } from './pages/FindingDetail';
import { Findings } from './pages/Findings';
import { NotFound } from './pages/NotFound';
import { Overview } from './pages/Overview';
import { Preview } from './pages/Preview';
import { Privacy } from './pages/Privacy';
import { Report } from './pages/Report';
import { Score } from './pages/Score';
import { DEFAULT_PLATFORM } from './data';
import { OLD_PAGES } from './paths';

export const routes: RouteObject[] = [
  {
    Component: Layout,
    children: [
      { index: true, Component: Overview },
      { path: 'about', Component: About },
      { path: 'privacy', Component: Privacy },
      // Addresses from before the demo had platforms.
      ...OLD_PAGES.map((page) => ({ path: page, element: <Navigate to={`/${DEFAULT_PLATFORM}/${page}`} replace /> })),
      {
        path: ':platform',
        children: [
          { index: true, Component: Overview },
          { path: 'score', Component: Score },
          { path: 'categories/:id', Component: Category },
          { path: 'findings', Component: Findings },
          { path: 'findings/:id', Component: FindingDetail },
          { path: 'preview', Component: Preview },
          { path: 'report', Component: Report },
          { path: '*', Component: NotFound },
        ],
      },
      { path: '*', Component: NotFound },
    ],
  },
];
