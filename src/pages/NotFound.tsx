import { ButtonLink } from '../components/ButtonLink';
import { usePageMeta } from '../hooks/usePageMeta';

export default function NotFound() {
  usePageMeta('Page Not Found', 'The requested page could not be found.');
  return (
    <section className="not-found">
      <div className="not-found__pattern" aria-hidden="true" />
      <div className="container not-found__inner">
        <p className="eyebrow eyebrow--light">
          <span className="eyebrow__line" />
          404
        </p>
        <h1 className="display">
          This page is not <em>on the map.</em>
        </h1>
        <p>
          The page you were looking for may have moved. Return to the homepage or explore our
          manufacturing capabilities.
        </p>
        <div className="not-found__actions">
          <ButtonLink to="/" variant="gold">
            RETURN HOME
          </ButtonLink>
          <ButtonLink to="/manufacturing" variant="outline-light">
            EXPLORE MANUFACTURING
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
