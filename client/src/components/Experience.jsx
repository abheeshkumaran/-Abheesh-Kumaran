import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Experience() {
  return (
    <Section id="experience" num="03" label="Experience">
      <ol className="jobs">
        {profile.experience.map((job) => (
          <li className={`job${job.gap ? ' job--gap' : ''}`} key={job.role + job.when}>
            <p className="job__when">
              {job.when}
              {job.current && <span className="tag">Current</span>}
            </p>
            <div className="job__main">
              <h3>{job.role}</h3>
              {job.org && <p className="job__org">{job.org}</p>}
              {job.note && (
                <p>
                  <span className="ph">{job.note}</span>
                </p>
              )}
              {job.points.length > 0 && (
                <ul>
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}
