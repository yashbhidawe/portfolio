import { experienceData } from "@/lib/data";

export default function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experienceData.map((item) => (
        <article key={item.title}>
          <div className="row">
            <h3>{item.company} <span>{item.role}</span></h3>
            <small>{item.title}</small>
          </div>
          <p>{item.description}</p>
        </article>
      ))}
    </section>
  );
}
