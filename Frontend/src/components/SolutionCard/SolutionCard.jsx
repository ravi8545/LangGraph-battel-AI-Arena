import { renderMarkdown } from '../../utils/renderMarkdown'

/** Solution Card Component */
function SolutionCard({ title, score, content, variant = 'primary', animClass = '' }) {
  const isPrimary = variant === 'primary'

  return (
    <div className={`solution-card glass-panel ${!isPrimary ? 'secondary' : ''} ${animClass}`}>
      <div className={`accent-line ${isPrimary ? 'primary-accent' : 'secondary-accent'}`} />

      <div className="solution-header">
        <div className="solution-title-group">
          <div className={`solution-icon ${isPrimary ? 'primary-icon' : 'secondary-icon'}`}>
            <span className="material-symbols-outlined">smart_toy</span>
          </div>
          <h3 className={`solution-title ${isPrimary ? 'primary-text' : 'secondary-text'}`}>{title}</h3>
        </div>

        <div className="score-badge">
          <span className={`material-symbols-outlined filled ${isPrimary ? 'primary-star' : 'secondary-star'}`}>
            {isPrimary ? 'star' : 'star_half'}
          </span>
          <span className="score-value">{score}/10</span>
        </div>
      </div>

      <div
        className="solution-body"
        dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }}
      />
    </div>
  )
}

export default SolutionCard
