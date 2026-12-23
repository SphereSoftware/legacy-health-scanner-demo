import { PrivacyNotice } from '@lhs/ui';
import { links } from '../config/links';
import { PageHeading } from '../Layout';

export function Privacy() {
  return (
    <div>
      <PageHeading eyebrow="Privacy" title="Privacy notice" lead="What the demo and the preview do with your data: nothing leaves your computer." />
      <PrivacyNotice companyPolicyUrl={links.companyPrivacy} />
    </div>
  );
}
