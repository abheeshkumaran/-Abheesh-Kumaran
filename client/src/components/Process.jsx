import Section from './Section.jsx';
import { profile } from '../data/profile.js';

export default function Process() {
  return (
    <Section id="process" num="02" label="Process">
      <p className="lead">How I run a project</p>
      <ol className="steps">
        {profile.process.map((step) => (
          <li className="step" key={step.title}>
            <span className="step__num">{step.num}</span>
            <h3>{step.title}</h3>
            <p>
              {step.text}
              {step.textBefore}
              {step.placeholder && <span className="ph">{step.placeholder}</span>}
              {step.textAfter}
            </p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
