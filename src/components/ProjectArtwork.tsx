import odysseusPreview from "../assets/projects/odysseus-afk.jpg";
import recoupPreview from "../assets/projects/recoup-b2b.jpg";
import heimdallPreview from "../assets/projects/heimdall.webp";
import connectPreview from "../assets/projects/my-connect.webp";
import type { Project } from "../data/portfolio";
import "./ProjectArtwork.css";

const previews: Record<string, string> = {
  "odysseus-afk": odysseusPreview,
  "recoup-b2b": recoupPreview,
  heimdall: heimdallPreview,
  "my-connect": connectPreview,
};

export default function ProjectArtwork({ project }: { project: Project }) {
  return (
    <div className={`project-artwork preview-${project.slug}`}>
      <div className="artwork-canvas">
        <img
          src={previews[project.slug]}
          alt={`${project.title} website preview`}
          loading="lazy"
          decoding="async"
        />
      </div>
    </div>
  );
}
