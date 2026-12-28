/* The screenshot of a project, from the public folder */
export default function ProjectPicture({ project }) {
  return <img src={`${import.meta.env.BASE_URL}${project.picture}`} alt={`Screenshot of ${project.name}`} decoding="async" />;
}
