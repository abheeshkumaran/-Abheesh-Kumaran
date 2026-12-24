import Reveal from './Reveal.jsx';
import SectionHeader from './SectionHeader.jsx';

export default function Projects({ profile }) {
  return (
    <section className="section" id="projects">
      <div className="container">
        <SectionHeader index="04" label="Projects" title="Things I have built." />

        <div className="projects">
          {profile.projects.map((p, i) => {
            const Tag = p.link ? 'a' : 'div';
            const linkProps = p.link ? { href: p.link, target: '_blank', rel: 'noreferrer' } : {};
            return (
              <Reveal key={p.title} delay={i * 100}>
                <Tag className={`project ${p.link ? 'project--link' : ''}`} {...linkProps}>
                  <span className="project__index">0{i + 1}</span>
                  <div className="project__main">
                    <h3>{p.title}</h3>
                    <p>{p.text}</p>
                  </div>
                  <span className="project__tag">{p.tag}</span>
                  {p.link && (
                    <span className="project__arrow" aria-hidden="true">
                      ↗
                    </span>
                  )}
                </Tag>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
