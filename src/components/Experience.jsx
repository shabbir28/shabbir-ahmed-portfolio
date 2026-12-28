import { education, experience } from '../data/content.js';
import Tiles, { Logos } from './Tiles.jsx';

function Job({ company, title, place, time, text, points, tools, main }) {
  return (
    <article className={main ? 'tile job main' : 'tile job'}>
      <p className={main ? 'job-time live' : 'job-time'}>{time}</p>
      <h3>{company}</h3>
      <p className="job-role">{title}{place && <span>{place}</span>}</p>
      {text && <p className="job-text">{text}</p>}
      {points && <ul className="job-text">{points.map(p => <li key={p}>{p}</li>)}</ul>}
      {tools && <Logos names={tools} />}
    </article>
  );
}

/* The current job fills the large tile; earlier work and education stand beside it */
export default function Experience() {
  return (
    <Tiles id="experience" title="Experience">
      {[...experience, ...education].map((j, i) => <Job key={j.company} main={!i} {...j} />)}
    </Tiles>
  );
}
