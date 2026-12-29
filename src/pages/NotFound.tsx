import { Link } from 'react-router';
import { ArrowLeft } from 'lucide-react';
import { Asterisk, TextLink } from '@/components/Elements';
import { usePage } from '@/hooks/usePage';

export default function NotFound() {
  usePage('Page not found', 'This page could not be found. Return to the FolioX portfolio.');
  return (
    <section className="page-width missing-page">
      <meta name="robots" content="noindex" />
      <div className="missing-print rise-in" aria-hidden="true">
        4<Asterisk />4
      </div>
      <div>
        <h1 className="section-heading">
          <span className="sr-only">404: </span>Page not found<span className="accent">.</span>
        </h1>
        <p className="body-copy">
          The link may be out of date. You can head home or browse the project archive.
        </p>
        <div className="flex flex-wrap items-center gap-x-7 gap-y-4">
          <Link className="action" to="/">
            <ArrowLeft /> Return home
          </Link>
          <TextLink to="/work">Explore work</TextLink>
        </div>
      </div>
    </section>
  );
}
