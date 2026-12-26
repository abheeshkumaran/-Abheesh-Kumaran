// One section frame: a small numbered label on the left, content on the right.
// The label sticks on desktop and sits inline on mobile (see style.css).
export default function Section({ id, num, label, children }) {
  return (
    <section className="sec wrap" id={id}>
      <div className="sec__label">
        <span className="num">{num}</span>
        <h2>{label}</h2>
      </div>
      <div className="sec__body">{children}</div>
    </section>
  );
}
