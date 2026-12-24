import type { Band, Category, EffectArea, Platform, Severity } from '@lhs/contracts';

export const SEVERITY_LABELS: Record<Severity, string> = {
  critical: 'Critical',
  high: 'High',
  medium: 'Medium',
  low: 'Low',
};

export const CATEGORY_LABELS: Record<Category, string> = {
  'custom-code': 'Custom code',
  'unused-fields': 'Unused fields',
  integrations: 'Outdated integrations',
  security: 'Security',
};

export const CATEGORY_DESCRIPTIONS: Record<Category, string> = {
  'custom-code': 'Code and automation that block upgrades: retired features, changes to the vendor\'s own code, and several tools acting on the same records.',
  'unused-fields': 'Custom fields, objects and code that nothing uses, but that still slow every change and migration.',
  integrations: 'Connections to other systems on retired interfaces, or that send data without encryption.',
  security: 'Secrets stored in clear text, broad administrator access, and integrations that sign in with a password.',
};

/** Short questions each category answers, for the cards. */
export const CATEGORY_QUESTIONS: Record<Category, string> = {
  'custom-code': 'Will our customizations survive the next upgrade?',
  'unused-fields': 'How much of what we built does anyone still use?',
  integrations: 'Are the connections to other systems on borrowed time?',
  security: 'Who can see everything, and where are the keys kept?',
};

export const PLATFORM_LABELS: Record<Platform, string> = {
  salesforce: 'Salesforce',
  dynamics365: 'Dynamics 365',
  sap: 'SAP ECC',
  netsuite: 'NetSuite',
};

export const PLATFORM_FULL_NAMES: Record<Platform, string> = {
  salesforce: 'Salesforce',
  dynamics365: 'Microsoft Dynamics 365',
  sap: 'SAP ECC 6.0',
  netsuite: 'Oracle NetSuite',
};

export const PLATFORM_KIND: Record<Platform, 'CRM' | 'ERP'> = {
  salesforce: 'CRM',
  dynamics365: 'CRM',
  sap: 'ERP',
  netsuite: 'ERP',
};

/** The one export the preview reads, per platform. */
export const PLATFORM_EXPORT: Record<Platform, { name: string; how: string }> = {
  salesforce: {
    name: 'Metadata API retrieve (.zip)',
    how: 'Retrieve the metadata with the Salesforce CLI or Workbench, using a package.xml that lists classes, triggers, flows, workflows, objects, layouts, profiles and named credentials.',
  },
  dynamics365: {
    name: 'Solution export (.zip)',
    how: 'Export your unmanaged solution, or the default solution, from the Power Apps maker portal.',
  },
  sap: {
    name: 'Table extracts (.zip of CSV files)',
    how: 'Your Basis team exports a few standard lists, such as TADIR, SCMON usage, ATC readiness results, SM59 destinations and SUIM users, as CSV and zips them.',
  },
  netsuite: {
    name: 'SuiteCloud project (.zip)',
    how: 'Import your account customizations into a SuiteCloud (SDF) project with the SuiteCloud CLI and zip the project folder.',
  },
};

export const BAND_LABELS: Record<Band, string> = {
  healthy: 'Healthy',
  'needs-attention': 'Needs attention',
  'at-risk': 'At risk',
  critical: 'Critical',
};

/**
 * The band word for one category. A high score with findings still in it says "Minor issues", not
 * "Healthy", so a card never reads "Healthy" above a list of findings.
 */
export function categoryBandLabel(band: Band, findingCount: number): string {
  return band === 'healthy' && findingCount > 0 ? 'Minor issues' : BAND_LABELS[band];
}

/** Said under a high category score that still has findings. */
export const MINOR_ISSUES_NOTE = 'The score stays high because these findings carry little weight. They are still worth clearing before an upgrade or a migration.';

export const EFFECT_LABELS: Record<EffectArea, string> = {
  cost: 'Cost',
  risk: 'Risk',
  'daily-work': 'Daily work',
};

export const SAMPLE_LABEL = 'Demo: sample data';

export const DISCLAIMER = 'This is an automated first look based on the export provided. It is not a security audit.';
