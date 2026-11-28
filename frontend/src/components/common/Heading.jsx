/**
 * Heading that can be split over several lines.
 * `lines` is a string or an array of strings (each item = one line).
 */
export default function Heading({ as: Tag = "h2", lines, className = "" }) {
  const list = Array.isArray(lines) ? lines : [lines];
  return (
    <Tag className={className}>
      {list.map((line, i) => (
        <span className="heading__line" key={i}>
          {line}
        </span>
      ))}
    </Tag>
  );
}
