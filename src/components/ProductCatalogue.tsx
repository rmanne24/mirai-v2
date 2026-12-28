import { ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { placeholderFields, valueLabels } from '../data/content';

type ProductCatalogueProps = {
  theme?: 'light' | 'dark';
};

const entries = [1, 2, 3];

export function ProductCatalogue({ theme = 'light' }: ProductCatalogueProps) {
  return (
    <div className={`catalogue catalogue--${theme}`}>
      <div className="catalogue__notice">
        <span className="catalogue__notice-dot" aria-hidden="true" />
        <p>
          <strong>Catalogue in preparation.</strong> Verified API intermediate details will replace
          the placeholders below. No product name, CAS number or specification is published until
          it is confirmed by Mirai Life Sciences.
        </p>
      </div>

      <div className="catalogue__list">
        {entries.map((entry) => (
          <details className="catalogue-row" key={entry} open={entry === 1}>
            <summary className="catalogue-row__summary">
              <span className="catalogue-row__num">0{entry}</span>
              <span className="catalogue-row__heading">
                <span className="catalogue-row__kicker">Manufactured by Mirai</span>
                <span className="catalogue-row__title">API Intermediate — Catalogue Entry 0{entry}</span>
              </span>
              <span className="catalogue-row__status">
                <span className="catalogue-row__status-dot" aria-hidden="true" />
                Details awaited
              </span>
              <ChevronDown className="catalogue-row__chevron" size={20} aria-hidden="true" />
            </summary>

            <div className="catalogue-row__body">
              <dl className="catalogue-row__fields">
                {placeholderFields.map((field) => (
                  <div key={field}>
                    <dt>{field}</dt>
                    <dd>{valueLabels.pending}</dd>
                  </div>
                ))}
              </dl>
              <div className="catalogue-row__actions">
                <Link
                  to="/contact?product=In-House%20Manufactured%20API%20Intermediates"
                  className="btn btn--outline-dark"
                >
                  <span>ENQUIRE ABOUT THIS ENTRY</span>
                </Link>
                <p>Reference this catalogue entry in your enquiry.</p>
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
