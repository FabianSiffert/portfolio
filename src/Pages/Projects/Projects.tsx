import styles from './Projects.module.scss'
import ProjectCard from './project/Project'
import { projectCatalogue } from './projectCatalogue'

const columns = [0, 1].map((column) =>
  projectCatalogue.map((project, index) => ({ project, index })).filter(({ index }) => index % 2 === column)
)

export default function Projects() {
  return (
    <div className={styles.projects}>
      {columns.map((column, columnIndex) => (
        <div key={columnIndex} className={styles.column}>
          {column.map(({ project, index }) => (
            <div key={project.title} style={{ order: index }}>
              <ProjectCard project={project} />
            </div>
          ))}
        </div>
      ))}
    </div>
  )
}
