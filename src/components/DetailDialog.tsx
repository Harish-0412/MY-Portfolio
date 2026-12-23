import { useLayoutEffect, useRef } from "react";
import { AnimatePresence, m as motion, useIsPresent, useReducedMotionConfig } from "framer-motion";
import { ArrowRight, ArrowUpRight, X } from "lucide-react";
import { identity, projects, type Credential, type Project } from "../data/portfolio";
import ProjectArtwork from "./ProjectArtwork";
import "./DetailDialog.css";

export type Detail =
  | { kind: "project"; project: Project }
  | { kind: "credential"; credential: Credential };

interface DetailProps {
  detail: Detail;
  onClose: () => void;
  onNext: (project: Project) => void;
}

function ProjectContent({ project, onNext }: { project: Project; onNext: (project: Project) => void }) {
  const nextProject = projects[(projects.indexOf(project) + 1) % projects.length];
  return (
    <>
      <div className="case-intro">
        <div className="case-title">
          <p className="meta">
            {project.category} <span>/</span> {project.status}
          </p>
          <h2 id="detail-title">{project.title}</h2>
          <p className="case-summary">{project.summary}</p>
          <div className="case-actions">
            {project.live && (
              <a className="button button-light" href={project.live.url} target="_blank" rel="noopener noreferrer">
                {project.live.label} <ArrowUpRight size={17} />
              </a>
            )}
            {project.repositoryUrl && (
              <a className="button button-outline" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                Source on GitHub <ArrowUpRight size={17} />
              </a>
            )}
          </div>
        </div>
        <ProjectArtwork project={project} />
      </div>
      <div className="project-facts">
        {project.date && <span className="meta">{project.date}</span>}
        <div className="tags">
          {project.tags.map(tag => <span key={tag}>{tag}</span>)}
        </div>
      </div>
      <div className="case-text">
        <section>
          <h3>The problem</h3>
          <p>{project.challenge}</p>
        </section>
        <section>
          <h3>How it works</h3>
          <p>{project.approach}</p>
        </section>
        <section>
          <h3>What the tests show</h3>
          <p>{project.outcome}</p>
          {project.evidence && (
            <a className="text-link" href={`${project.repositoryUrl}/blob/main/${project.evidence.path}`} target="_blank" rel="noopener noreferrer">
              {project.evidence.label} <ArrowUpRight size={17} />
            </a>
          )}
        </section>
      </div>
      <button className="next-project" onClick={() => onNext(nextProject)}>
        <span className="meta">Next project</span>
        <span>{nextProject.title} <ArrowRight /></span>
      </button>
    </>
  );
}

function CredentialContent({ credential }: { credential: Credential }) {
  return (
    <div className="credential-content">
      <p className="meta">{credential.provider}</p>
      <h2 id="detail-title">{credential.title}</h2>
      <div className="credential-columns">
        <div className="credential-proof">
          <img src={credential.previewUrl} alt={`${credential.title} certificate awarded to ${identity.name}`} decoding="async" />
          <a className="button button-light" href={credential.url} target="_blank" rel="noopener noreferrer">
            Open original certificate <ArrowUpRight size={17} />
          </a>
        </div>
        <div className="credential-information">
          <p>{credential.description}</p>
          <dl>
            {credential.issuedOn && <div><dt>Issued</dt><dd>{credential.issuedOn}</dd></div>}
            {credential.expiresOn && <div><dt>Valid until</dt><dd>{credential.expiresOn}</dd></div>}
            {credential.credentialId && <div><dt>Credential ID</dt><dd>{credential.credentialId}</dd></div>}
          </dl>
          <div className="tags">
            {credential.skills.map(skill => <span key={skill}>{skill}</span>)}
          </div>
          <details className="curriculum">
            <summary>Course topics</summary>
            {credential.concepts.map(concept => (
              <div key={concept.title}>
                <h3>{concept.title}</h3>
                <p>{concept.description}</p>
              </div>
            ))}
          </details>
          {credential.sourceUrl && (
            <a className="text-link" href={credential.sourceUrl} target="_blank" rel="noopener noreferrer">
              View curriculum <ArrowUpRight size={17} />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default function DetailDialog({ detail, onClose, onNext }: DetailProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const backRef = useRef<HTMLButtonElement>(null);
  const reduced = useReducedMotionConfig();
  const present = useIsPresent();
  const title = detail.kind === "project" ? detail.project.title : detail.credential.title;

  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.documentElement.style.overflow = previousOverflow;
    };
  }, []);

  useLayoutEffect(() => {
    const previousTitle = document.title;
    document.title = `${title} | ${identity.name}`;
    return () => { document.title = previousTitle; };
  }, [title]);

  return (
    <motion.dialog
      className="detail-dialog"
      ref={dialogRef}
      aria-labelledby="detail-title"
      initial={reduced ? false : { opacity: 0, y: 22 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 14, transition: { duration: reduced ? 0 : 0.2 } }}
      transition={{ duration: reduced ? 0 : 0.34, ease: [0.22, 1, 0.36, 1] }}
      onCancel={event => {
        event.preventDefault();
        if (present) onClose();
      }}
    >
      <div className="detail-nav">
        <div className="page-width">
          <span>{identity.name}<span aria-hidden="true" className="detail-divider">/</span>{detail.kind === "project" ? "Work" : "Credentials"}</span>
          <button className="button button-outline" ref={backRef} onClick={() => present && onClose()}>
            Back to portfolio <X size={16} />
          </button>
        </div>
      </div>
      <div className="page-width">
        <AnimatePresence initial={false} mode="wait" onExitComplete={() => {
          if (dialogRef.current) dialogRef.current.scrollTop = 0;
          backRef.current?.focus({preventScroll: true});
        }}>
          <motion.div
            key={title}
            initial={reduced ? false : { opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: reduced ? 0 : -16 }}
            transition={{ duration: reduced ? 0 : 0.2, ease: "easeOut" }}
          >
            {detail.kind === "project" ? (
              <ProjectContent project={detail.project} onNext={onNext} />
            ) : (
              <CredentialContent credential={detail.credential} />
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.dialog>
  );
}
