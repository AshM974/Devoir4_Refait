export default function ProjectCard({ image, title, description, link }) {
  return (
    <article>
      {image && <img src={image} alt={title} />}
      <h3>{title}</h3>
      <p>{description}</p>
      {link && (
        <a href={link} target="_blank" rel="noreferrer">
          Voir le site
        </a>
      )}
    </article>
  );
}
