import type { Band, Category, Effort, Severity } from '@lhs/contracts';

export const SEVERITY_LABELS: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  platform: 'Platform',
  dependencies: 'Dependencies',
  security: 'Security',
  architecture: 'Architecture',
  delivery: 'Delivery',
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  platform: 'Runtimes, operating systems and databases: whether they still get security fixes, and when that ends.',
  dependencies: 'Libraries, frameworks and application servers that the systems are built on.',
  security: 'Risky settings in the .NET configuration: clear-text secrets, unsafe production settings and weak cryptography.',
  architecture: 'Technology with no direct upgrade path, which needs a rewrite or a planned replacement.',
  delivery: 'Whether each system has an owner, automated tests and recent releases.',
};

export const BAND_LABELS: Record<Band, string> = {
  healthy: 'Healthy',
  'needs-attention': 'Needs attention',
  'at-risk': 'At risk',
  critical: 'Critical',
};

export const EFFORT_LABELS: Record<Effort, string> = {
  S: 'Up to 2 weeks',
  M: '2 to 6 weeks',
  L: '6 to 12 weeks',
  XL: 'More than 12 weeks',
};

export const DISCLAIMER = 'This is an automated first look based on the files provided. It is not a security audit.';
