import Reveal from './Reveal.jsx';

export default function SectionHeader({ index, label, title }) {
  return (
    <header className="section-header">
      <Reveal variant="fade" className="section-label">
        <span>{index}</span>
        <span className="section-label__line" />
        <span>{label}</span>
      </Reveal>
      <Reveal as="h2" variant="mask" delay={100} className="section-title">
        <span>{title}</span>
      </Reveal>
    </header>
  );
}
