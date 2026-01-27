import ProjectCard from "../components/ProjectCard";

export default function Portfolio() {
  const projects = [
    { title: "Projet 1", description: "Description projet 1", link: "https://example.com" },
    { title: "Projet 2", description: "Description projet 2", link: "https://example.com" },
    { title: "Projet 3", description: "Description projet 3", link: "https://example.com" },
  ];

  return (
    <section>
      <h1>Portfolio</h1>

      <div>
        {projects.map((p, index) => (
          <ProjectCard
            key={index}
            title={p.title}
            description={p.description}
            link={p.link}
          />
        ))}
      </div>
    </section>
  );
}
