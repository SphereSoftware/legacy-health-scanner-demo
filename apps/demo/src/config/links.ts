import type { Platform } from '@lhs/contracts';
import { requestLink, withUtm } from '@lhs/ui';

/**
 * Every outbound link in the demo, in one place. Each can be overridden at build time with the
 * VITE_ variable of the same name. Request links name the tool, what was asked for and the
 * platform, so the request reaches Sphere with the tool attached.
 * The site reads them and hands them to the CRM form; values must be lower-case letters, digits and
 * hyphens, at most 64 characters.
 */
const REQUEST = import.meta.env.VITE_REQUEST_ACCESS_URL || 'https://www.sphereinc.com/services/platform-reboot#contact-form';
const FULL_REPORT = import.meta.env.VITE_FULL_REPORT_URL || 'https://www.sphereinc.com/services/platform-reboot#contact-form';
// Sphere's company privacy policy. The product's own notice is the /privacy page.
const PRIVACY = import.meta.env.VITE_PRIVACY_URL || 'https://www.sphereinc.com/privacy';

export const links = {
  requestAccess: (platform?: Platform) => requestLink(REQUEST, 'demo', 'access', platform),
  fullReport: (platform?: Platform) => requestLink(FULL_REPORT, 'demo', 'report', platform),
  companyPrivacy: withUtm(PRIVACY, 'demo'),
} as const;

/** What happens after the request form, shown beside every request button. It promises no reply time. */
export const NEXT_STEPS = [
  'Fill in a short form on sphereinc.com. It takes about a minute.',
  'A Sphere modernization expert replies to set up a short call.',
  'After the call you get a download link for the preview, to run on your own export.',
];
