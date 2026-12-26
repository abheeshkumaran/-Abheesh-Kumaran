import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Contact() {
  return (
    <Section id="contact" num="07" label="Contact">
      <h3 className="contact__title">{profile.contactNote}</h3>
      <a className="contact__mail" href={`mailto:${profile.email}`}>
        {profile.email}
      </a>
      <div className="contact__list">
        <div className="contact__row">
          <span>Phone</span>
          <span>
            <a href={profile.phoneHref}>{profile.phone}</a>
          </span>
        </div>
        <div className="contact__row">
          <span>Location</span>
          <span>{profile.location}</span>
        </div>
        <div className="contact__row">
          <span>LinkedIn</span>
          <span>
            {profile.linkedin ? (
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                {profile.linkedin.replace(/^https?:\/\/(www\.)?/, '')}
              </a>
            ) : (
              <span className="ph">{profile.linkedinPlaceholder}</span>
            )}
          </span>
        </div>
        <div className="contact__row">
          <span>GitHub</span>
          <span>
            <a href={profile.github} target="_blank" rel="noreferrer">
              github.com/abheeshkumaran
            </a>
          </span>
        </div>
      </div>
    </Section>
  );
}
