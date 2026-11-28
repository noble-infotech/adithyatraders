import Heading from "./Heading";

/**
 * Reusable section heading used on every page:
 *   /EYEBROW
 *   Big Title                     side text (optional)
 *                                 [action] (optional)
 */
export default function SectionHeader({ eyebrow, title, titleLines, side, action, center = false, light = false, className = "" }) {
  return (
    <div className={`section-header ${center ? "section-header--center" : ""} ${light ? "section-header--light" : ""} ${className}`}>
      <div className="section-header__main">
        {eyebrow && (
          <div className="eyebrow">
            <span className="eyebrow__slash">/</span>
            {eyebrow}
          </div>
        )}
        <Heading as="h2" className="section-title" lines={titleLines || title} />
      </div>
      {(side || action) && (
        <div className="section-header__side">
          {side && <p>{side}</p>}
          {action}
        </div>
      )}
    </div>
  );
}
