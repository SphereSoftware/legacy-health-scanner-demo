import { Link } from 'react-router';
import { PageHeading } from '../Layout';

export function NotFound() {
  return (
    <div>
      <PageHeading title="Page not found" lead="This page is not part of the demo." />
      <p><Link to="/">Go to the overview</Link></p>
    </div>
  );
}
