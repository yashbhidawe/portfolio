import { education, skills } from "@/lib/data";

export default function Skills() {
  return (
    <>
      <section id="skills">
        <h2>Skills</h2>
        <dl>
          {Object.entries(skills).map(([group, items]) => (
            <div key={group}>
              <dt>{group}</dt>
              <dd>{items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section>
        <h2>Education</h2>
        <div className="row">
          <h3>{education.school}</h3>
          <small>{education.date}</small>
        </div>
        <p>{education.degree}</p>
      </section>
    </>
  );
}
