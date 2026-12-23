import { withUtm } from '@lhs/ui';

/**
 * Every outbound link in the demo, in one place. Each can be
 * overridden at build time with the VITE_ variable of the same name.
 */
// Request access and the full report both lead to Platform Reboot, the service this scanner leads into.
const REQUEST_ACCESS = import.meta.env.VITE_REQUEST_ACCESS_URL || 'https://www.sphereinc.com/services/platform-reboot#contact-form';
const FULL_REPORT = import.meta.env.VITE_FULL_REPORT_URL || 'https://www.sphereinc.com/services/platform-reboot#contact-form';
// Sphere's company privacy policy. The product's own notice is the /privacy page.
const PRIVACY = import.meta.env.VITE_PRIVACY_URL || 'https://www.sphereinc.com/privacy';

export const links = {
  requestAccess: withUtm(REQUEST_ACCESS, 'demo'),
  fullReport: withUtm(FULL_REPORT, 'demo'),
  companyPrivacy: withUtm(PRIVACY, 'demo'),
} as const;
