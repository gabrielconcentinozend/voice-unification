/**
 * Empty-state illustration ported from v1/index.html's `#tpl-zero-state-illu`
 * template (Figma 18703:73229, illustration 17367:62579 "No search results"):
 * a faded document "sheet" behind a magnifier glass, on a circular disc.
 */
export function ZeroStateIllu() {
  return (
    <div className="zero-state-illu" aria-hidden="true">
      <div className="zero-state-illu__disc" />
      <div className="zero-state-illu__sheet">
        <div className="zero-state-illu__sheet-bg">
          <div className="zero-state-illu__row">
            <span className="zero-state-illu__sq" />
            <span className="zero-state-illu__lines">
              <span className="zero-state-illu__line zero-state-illu__line--short" />
              <span className="zero-state-illu__line" />
            </span>
          </div>
          <div className="zero-state-illu__row zero-state-illu__row--dim2">
            <span className="zero-state-illu__sq" />
            <span className="zero-state-illu__lines">
              <span className="zero-state-illu__line zero-state-illu__line--short" />
              <span className="zero-state-illu__line" />
            </span>
          </div>
          <div className="zero-state-illu__row zero-state-illu__row--dim3">
            <span className="zero-state-illu__sq" />
            <span className="zero-state-illu__lines">
              <span className="zero-state-illu__line zero-state-illu__line--short" />
              <span className="zero-state-illu__line" />
            </span>
          </div>
        </div>
      </div>
      <div className="zero-state-illu__glass">
        <img src="/assets/empty-state/magnifier.svg" width={55} height={46} alt="" decoding="async" />
      </div>
    </div>
  );
}
