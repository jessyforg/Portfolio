import { Link } from 'react-router'
import { getCaseStudy } from '../../content/caseStudies'
import { projectPath } from '../../content/projects'
import type { ProjectSummary } from '../../types/project'
import { assetUrl } from '../../utils/assetPaths'
import { TechTagList } from './TechTag'
import styles from './ProjectCard.module.css'

interface ProjectCardProps {
  project: ProjectSummary
}

/**
 * One project row: screenshot thumbnail beside the summary.
 * The whole row is clickable: the case-study link stretches over it, but it is still
 * a single, descriptively named link for keyboard and screen-reader users.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const thumbnail = getCaseStudy(project.slug).screenshots[0]
  // Phone screenshots (taller than wide) have 480/960px files; desktop ones 960/1600px.
  const portrait = thumbnail ? thumbnail.height > thumbnail.width : false
  const thumbWidth = portrait ? 480 : 960

  return (
    <article className={styles.card}>
      {thumbnail && (
        <img
          className={portrait ? `${styles.thumbnail} ${styles.portrait}` : styles.thumbnail}
          src={assetUrl(`${thumbnail.basePath}-${String(thumbWidth)}.webp`)}
          width={thumbWidth}
          height={Math.round((thumbWidth * thumbnail.height) / thumbnail.width)}
          alt={`Screenshot of ${project.name}`}
          loading="lazy"
          decoding="async"
        />
      )}

      <div className={styles.body}>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.tagline}>{project.tagline}</p>
        <p className={styles.summary}>{project.summary}</p>

        <dl className={styles.facts}>
          <div>
            <dt>Role</dt>
            <dd>{project.role}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
        </dl>

        <TechTagList label={`Technologies used in ${project.name}`} items={project.technologies} />

        <div className={styles.links}>
          <Link to={projectPath(project)} className={styles.link} viewTransition>
            Read the {project.name} case study
          </Link>
          {project.websiteUrl && (
            <a href={project.websiteUrl} className={styles.external}>
              Visit the {project.name} website
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
