import { Link } from 'react-router';
import { xPath } from '@/assets/identity';

export function Wordmark({ home = false, onClick }: { home?: boolean; onClick?: () => void }) {
  const lettering = (
    <>
      Folio<span className="sr-only">X</span>
      <svg
        className="wordmark-x"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d={xPath} />
      </svg>
      <sup aria-hidden="true">&reg;</sup>
    </>
  );
  return home ? (
    <Link className="wordmark" aria-label="FolioX home" to="/" onClick={onClick}>
      {lettering}
    </Link>
  ) : (
    <span className="wordmark">{lettering}</span>
  );
}
