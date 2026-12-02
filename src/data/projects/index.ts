/**
 * Central project registry combining engineering and UI/UX case studies.
 * Order here controls how "Latest Work" and "All Projects" appear across the site.
 */
import { codingProjects } from "./coding";
import { figmaProjects } from "./figma";

export { figmaProjects };
export { codingProjects } from "./coding";
export const allProjects = [...codingProjects, ...figmaProjects];
