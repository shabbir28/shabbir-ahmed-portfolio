import { skills } from '../data/content.js';
import Tiles, { Logos } from './Tiles.jsx';

/* One tile for each area; styles.css gives the longer lists the wider tiles */
export default function Skills() {
  return (
    <Tiles id="skills" title="Skills">
      {skills.map(s => (
        <div className="tile area" key={s.area}>
          <h3>{s.area}</h3>
          <Logos names={s.items} />
        </div>
      ))}
    </Tiles>
  );
}
