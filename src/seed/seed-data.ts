export type HexColor = `#${string}`;

export type LocalizedItem = {
  locale?: string;
  // Meme valeur entre FR/EN pour relier les traductions au meme document Strapi.
  documentKey?: string;
};

export type TechTypeSeed = {
  key: string;
  name: string;
  slug?: string;
  color?: HexColor;
};

export type TechnologySeed = {
  key: string;
  name: string;
  slug?: string;
  technologyTypeKey?: string;
  colorTag?: HexColor;
  colorText?: HexColor;
};

export type SkillCategorySeed = LocalizedItem & {
  key: string;
  name: string;
  slug?: string;
  order?: number;
};

export type SkillSeed = LocalizedItem & {
  key: string;
  name: string;
  slug?: string;
  since?: string;
  skillCategoryKey?: string;
  othersTechnologyKeys?: string[];
  // Legacy support: if present, all items are mapped to others_technologies.
  technologyKeys?: string[];
  dreyfusNotation?: {
    level: 'L1' | 'L2' | 'L3' | 'L4' | 'L5';
    rating: number;
    proficiency: number;
  };
};

export type HobbyCategorySeed = LocalizedItem & {
  key: string;
  name: string;
  slug?: string;
  order: number;
  color?: HexColor;
};

export type HobbySeed = LocalizedItem & {
  key: string;
  name: string;
  slug?: string;
  description: string;
  hobbyCategoryKey?: string;
};

export type EducationSeed = LocalizedItem & {
  key: string;
  institution: string;
  title: string;
  slug?: string;
  resume?: string;
  startDate: string;
  endDate?: string;
  location: string;
};

export type ProfessionalExperienceSeed = LocalizedItem & {
  key: string;
  companyName: string;
  slug?: string;
  position?: string;
  startDate: string;
  endDate?: string;
  location: string;
  missions: string;
  resume: string;
  technologyKeys?: string[];
};

export type ProjectSeed = LocalizedItem & {
  key: string;
  title: string;
  slug?: string;
  description?: string;
  body?: string;
  link?: string;
  pubDate?: string;
  technologyKeys?: string[];
};

export type NotationThemeSeed = {
  locale?: string;
  colorL1?: HexColor;
  colorL2?: HexColor;
  colorL3?: HexColor;
  colorL4?: HexColor;
  colorL5?: HexColor;
  dreyfusSummaryMd?: string;
};

export type SeedData = {
  techTypes: TechTypeSeed[];
  technologies: TechnologySeed[];
  skillCategories: SkillCategorySeed[];
  skills: SkillSeed[];
  hobbyCategories: HobbyCategorySeed[];
  hobbies: HobbySeed[];
  educations: EducationSeed[];
  professionalExperiences: ProfessionalExperienceSeed[];
  projects: ProjectSeed[];
  notationThemes: NotationThemeSeed[];
};

// Remplis ces tableaux avec tes donnees.
// export const seedData: SeedData = {
//   techTypes: [],
//   technologies: [],
//   skillCategories: [],
//   skills: [],
//   hobbyCategories: [],
//   hobbies: [],
//   educations: [],
//   professionalExperiences: [],
//   projects: [],
//   notationThemes: [],
// };

export const seedData: SeedData = {
  // Propose depuis /Perso/_models + public/skills_structure.md
  // Notes:
  // - Les dates (sauf Natural Solutions) sont des estimations coherentes a confirmer.
  // - Les sections hobbies/educations ont ete completees a partir des informations partagees.

  techTypes: [
    { key: 'frontend', name: 'Frontend', slug: 'frontend', color: '#1E293B' },
    { key: 'backend', name: 'Backend', slug: 'backend', color: '#0F766E' },
    { key: 'devops', name: 'DevOps', slug: 'devops', color: '#EA580C' },
    { key: 'qualite-tests', name: 'Qualite / Tests', slug: 'qualite-tests', color: '#B45309' },
    {
      key: 'design-patterns-architecture',
      name: 'Design Patterns & Architecture',
      slug: 'design-patterns-architecture',
      color: '#7C3AED',
    },
    {
      key: 'bases-donnees',
      name: 'Bases de donnees (SGBD & SQL)',
      slug: 'bases-de-donnees-sgbd-sql',
      color: '#1D4ED8',
    },
    { key: 'outils-environnement', name: 'Outils / Environnement', slug: 'outils-environnement', color: '#475569' },
    { key: 'systemes', name: 'Systemes', slug: 'systemes', color: '#334155' },
    { key: 'data-science', name: 'Data Science', slug: 'data-science', color: '#0EA5E9' },
  ],

  technologies: [
    { key: 'html5', name: 'HTML5', technologyTypeKey: 'frontend', colorTag: '#E34F26', colorText: '#FFFFFF' },
    { key: 'css3', name: 'CSS3 / SCSS', technologyTypeKey: 'frontend', colorTag: '#1572B6', colorText: '#FFFFFF' },
    { key: 'javascript', name: 'JavaScript', technologyTypeKey: 'frontend', colorTag: '#F7DF1E', colorText: '#111111' },
    { key: 'typescript', name: 'TypeScript', technologyTypeKey: 'frontend', colorTag: '#3178C6', colorText: '#FFFFFF' },
    { key: 'angular', name: 'Angular', technologyTypeKey: 'frontend', colorTag: '#DD0031', colorText: '#FFFFFF' },
    { key: 'angular-material', name: 'Angular Material', technologyTypeKey: 'frontend', colorTag: '#673AB7', colorText: '#FFFFFF' },
    { key: 'rxjs', name: 'RxJS', technologyTypeKey: 'frontend', colorTag: '#B7178C', colorText: '#FFFFFF' },
    { key: 'react', name: 'React', technologyTypeKey: 'frontend', colorTag: '#61DAFB', colorText: '#111111' },
    { key: 'ionic', name: 'Ionic', technologyTypeKey: 'frontend', colorTag: '#3880FF', colorText: '#FFFFFF' },
    { key: 'bootstrap', name: 'Bootstrap', technologyTypeKey: 'frontend', colorTag: '#7952B3', colorText: '#FFFFFF' },
    { key: 'leaflet', name: 'Leaflet', technologyTypeKey: 'frontend', colorTag: '#199900', colorText: '#FFFFFF' },

    { key: 'nodejs', name: 'Node.js', technologyTypeKey: 'backend', colorTag: '#5FA04E', colorText: '#FFFFFF' },
    { key: 'express', name: 'Express', technologyTypeKey: 'backend', colorTag: '#000000', colorText: '#FFFFFF' },
    { key: 'python', name: 'Python', technologyTypeKey: 'backend', colorTag: '#3776AB', colorText: '#FFFFFF' },
    { key: 'flask', name: 'Flask', technologyTypeKey: 'backend', colorTag: '#111111', colorText: '#FFFFFF' },
    { key: 'alembic', name: 'Alembic', technologyTypeKey: 'backend', colorTag: '#444444', colorText: '#FFFFFF' },
    { key: 'marshmallow', name: 'Marshmallow', technologyTypeKey: 'backend', colorTag: '#8B5CF6', colorText: '#FFFFFF' },
    { key: 'celery', name: 'Celery', technologyTypeKey: 'backend', colorTag: '#37814A', colorText: '#FFFFFF' },
    { key: 'gunicorn', name: 'Gunicorn', technologyTypeKey: 'backend', colorTag: '#499848', colorText: '#FFFFFF' },

    { key: 'prisma', name: 'Prisma', technologyTypeKey: 'design-patterns-architecture', colorTag: '#2D3748', colorText: '#FFFFFF' },
    { key: 'sqlalchemy', name: 'SQLAlchemy', technologyTypeKey: 'design-patterns-architecture', colorTag: '#D71F00', colorText: '#FFFFFF' },

    { key: 'sql', name: 'SQL', technologyTypeKey: 'bases-donnees', colorTag: '#336791', colorText: '#FFFFFF' },
    { key: 'postgresql', name: 'PostgreSQL', technologyTypeKey: 'bases-donnees', colorTag: '#336791', colorText: '#FFFFFF' },
    { key: 'postgis', name: 'PostGIS', technologyTypeKey: 'bases-donnees', colorTag: '#2F6DB3', colorText: '#FFFFFF' },
    { key: 'mysql', name: 'MySQL', technologyTypeKey: 'bases-donnees', colorTag: '#4479A1', colorText: '#FFFFFF' },

    { key: 'cypress', name: 'Cypress', technologyTypeKey: 'qualite-tests', colorTag: '#17202C', colorText: '#FFFFFF' },
    { key: 'pytest', name: 'Pytest', technologyTypeKey: 'qualite-tests', colorTag: '#0A9EDC', colorText: '#FFFFFF' },
    { key: 'black', name: 'Black', technologyTypeKey: 'qualite-tests', colorTag: '#222222', colorText: '#FFFFFF' },
    { key: 'prettier', name: 'Prettier', technologyTypeKey: 'qualite-tests', colorTag: '#F7B93E', colorText: '#111111' },
    { key: 'eslint', name: 'ESLint', technologyTypeKey: 'qualite-tests', colorTag: '#4B32C3', colorText: '#FFFFFF' },

    { key: 'docker', name: 'Docker', technologyTypeKey: 'devops', colorTag: '#2496ED', colorText: '#FFFFFF' },
    { key: 'docker-compose', name: 'docker-compose', technologyTypeKey: 'devops', colorTag: '#1D63ED', colorText: '#FFFFFF' },
    { key: 'github-actions', name: 'GitHub Actions', technologyTypeKey: 'devops', colorTag: '#2088FF', colorText: '#FFFFFF' },
    { key: 'gitlab-ci', name: 'GitLab CI/CD', technologyTypeKey: 'devops', colorTag: '#FC6D26', colorText: '#FFFFFF' },
    { key: 'selenium', name: 'Selenium', technologyTypeKey: 'outils-environnement', colorTag: '#43B02A', colorText: '#FFFFFF' },
    { key: 'firebase', name: 'Firebase', technologyTypeKey: 'outils-environnement', colorTag: '#FFCA28', colorText: '#111111' },
    { key: 'google-sheets-api', name: 'Google Sheets API', technologyTypeKey: 'outils-environnement', colorTag: '#0F9D58', colorText: '#FFFFFF' },

    { key: 'pandas', name: 'Pandas', technologyTypeKey: 'data-science', colorTag: '#150458', colorText: '#FFFFFF' },
    { key: 'numpy', name: 'NumPy', technologyTypeKey: 'data-science', colorTag: '#013243', colorText: '#FFFFFF' },
    { key: 'scipy', name: 'SciPy', technologyTypeKey: 'data-science', colorTag: '#8CAAE6', colorText: '#111111' },
    { key: 'matplotlib', name: 'Matplotlib', technologyTypeKey: 'data-science', colorTag: '#11557C', colorText: '#FFFFFF' },
    { key: 'matlab', name: 'MATLAB', technologyTypeKey: 'data-science', colorTag: '#E16737', colorText: '#FFFFFF' },
    { key: 'r-lang', name: 'R', technologyTypeKey: 'data-science', colorTag: '#276DC3', colorText: '#FFFFFF' },
  ],

  skillCategories: [
    { key: 'frontend-fr', documentKey: 'skill-category-frontend', locale: 'fr', name: 'Frontend', slug: 'frontend', order: 1 },
    { key: 'frontend-en', documentKey: 'skill-category-frontend', locale: 'en', name: 'Frontend', slug: 'frontend', order: 1 },
    { key: 'backend-fr', documentKey: 'skill-category-backend', locale: 'fr', name: 'Backend', slug: 'backend', order: 2 },
    { key: 'backend-en', documentKey: 'skill-category-backend', locale: 'en', name: 'Backend', slug: 'backend', order: 2 },
    { key: 'qualite-tests-fr', documentKey: 'skill-category-quality-tests', locale: 'fr', name: 'Qualite / Tests', slug: 'qualite-tests', order: 3 },
    { key: 'qualite-tests-en', documentKey: 'skill-category-quality-tests', locale: 'en', name: 'Quality / Testing', slug: 'quality-testing', order: 3 },
    {
      key: 'design-patterns-architecture-fr',
      documentKey: 'skill-category-design-patterns-architecture',
      locale: 'fr',
      name: 'Design Patterns & Architecture',
      slug: 'design-patterns-architecture',
      order: 4,
    },
    {
      key: 'design-patterns-architecture-en',
      documentKey: 'skill-category-design-patterns-architecture',
      locale: 'en',
      name: 'Design Patterns & Architecture',
      slug: 'design-patterns-architecture',
      order: 4,
    },
    {
      key: 'bases-donnees-fr',
      documentKey: 'skill-category-databases-sql',
      locale: 'fr',
      name: 'Bases de donnees (SGBD & SQL)',
      slug: 'bases-de-donnees-sgbd-sql',
      order: 5,
    },
    {
      key: 'bases-donnees-en',
      documentKey: 'skill-category-databases-sql',
      locale: 'en',
      name: 'Databases (DBMS & SQL)',
      slug: 'databases-dbms-sql',
      order: 5,
    },
    { key: 'devops-fr', documentKey: 'skill-category-devops', locale: 'fr', name: 'DevOps', slug: 'devops', order: 6 },
    { key: 'devops-en', documentKey: 'skill-category-devops', locale: 'en', name: 'DevOps', slug: 'devops', order: 6 },
    { key: 'outils-environnement-fr', documentKey: 'skill-category-tools-environment', locale: 'fr', name: 'Outils / Environnement', slug: 'outils-environnement', order: 7 },
    { key: 'outils-environnement-en', documentKey: 'skill-category-tools-environment', locale: 'en', name: 'Tools / Environment', slug: 'tools-environment', order: 7 },
    { key: 'systemes-fr', documentKey: 'skill-category-systems', locale: 'fr', name: 'Systemes', slug: 'systemes', order: 8 },
    { key: 'systemes-en', documentKey: 'skill-category-systems', locale: 'en', name: 'Systems', slug: 'systems', order: 8 },
    { key: 'data-science-fr', documentKey: 'skill-category-data-science', locale: 'fr', name: 'Data Science', slug: 'data-science', order: 9 },
    { key: 'data-science-en', documentKey: 'skill-category-data-science', locale: 'en', name: 'Data Science', slug: 'data-science', order: 9 },
  ],

  skills: [
    { key: 'skill-html5-fr', documentKey: 'skill-html5', locale: 'fr', name: 'HTML5', since: '2020-01-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['html5'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-html5-en', documentKey: 'skill-html5', locale: 'en', name: 'HTML5', since: '2020-01-01', skillCategoryKey: 'frontend-en', technologyKeys: ['html5'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-css3-fr', documentKey: 'skill-css3-scss', locale: 'fr', name: 'CSS3 / SCSS', since: '2020-01-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['css3'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-css3-en', documentKey: 'skill-css3-scss', locale: 'en', name: 'CSS3 / SCSS', since: '2020-01-01', skillCategoryKey: 'frontend-en', technologyKeys: ['css3'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-javascript-fr', documentKey: 'skill-javascript', locale: 'fr', name: 'JavaScript', since: '2020-01-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['javascript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-javascript-en', documentKey: 'skill-javascript', locale: 'en', name: 'JavaScript', since: '2020-01-01', skillCategoryKey: 'frontend-en', technologyKeys: ['javascript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-typescript-fr', documentKey: 'skill-typescript', locale: 'fr', name: 'TypeScript', since: '2021-09-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['typescript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-typescript-en', documentKey: 'skill-typescript', locale: 'en', name: 'TypeScript', since: '2021-09-01', skillCategoryKey: 'frontend-en', technologyKeys: ['typescript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-angular-fr', documentKey: 'skill-angular', locale: 'fr', name: 'Angular', since: '2019-01-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['angular', 'angular-material', 'rxjs'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-angular-en', documentKey: 'skill-angular', locale: 'en', name: 'Angular', since: '2019-01-01', skillCategoryKey: 'frontend-en', technologyKeys: ['angular', 'angular-material', 'rxjs'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-react-fr', documentKey: 'skill-react', locale: 'fr', name: 'React', since: '2021-09-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['react'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-react-en', documentKey: 'skill-react', locale: 'en', name: 'React', since: '2021-09-01', skillCategoryKey: 'frontend-en', technologyKeys: ['react'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-ionic-fr', documentKey: 'skill-ionic', locale: 'fr', name: 'Ionic', since: '2020-03-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['ionic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-ionic-en', documentKey: 'skill-ionic', locale: 'en', name: 'Ionic', since: '2020-03-01', skillCategoryKey: 'frontend-en', technologyKeys: ['ionic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-bootstrap-fr', documentKey: 'skill-bootstrap', locale: 'fr', name: 'Bootstrap', since: '2019-01-01', skillCategoryKey: 'frontend-fr', technologyKeys: ['bootstrap'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-bootstrap-en', documentKey: 'skill-bootstrap', locale: 'en', name: 'Bootstrap', since: '2019-01-01', skillCategoryKey: 'frontend-en', technologyKeys: ['bootstrap'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },

    { key: 'skill-node-fr', documentKey: 'skill-nodejs', locale: 'fr', name: 'Node.js', since: '2021-09-01', skillCategoryKey: 'backend-fr', technologyKeys: ['nodejs', 'express'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-node-en', documentKey: 'skill-nodejs', locale: 'en', name: 'Node.js', since: '2021-09-01', skillCategoryKey: 'backend-en', technologyKeys: ['nodejs', 'express'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-python-fr', documentKey: 'skill-python', locale: 'fr', name: 'Python', since: '2016-01-01', skillCategoryKey: 'backend-fr', technologyKeys: ['python', 'flask'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-python-en', documentKey: 'skill-python', locale: 'en', name: 'Python', since: '2016-01-01', skillCategoryKey: 'backend-en', technologyKeys: ['python', 'flask'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-prisma-fr', documentKey: 'skill-prisma', locale: 'fr', name: 'Prisma', since: '2021-09-01', skillCategoryKey: 'design-patterns-architecture-fr', technologyKeys: ['prisma'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-prisma-en', documentKey: 'skill-prisma', locale: 'en', name: 'Prisma', since: '2021-09-01', skillCategoryKey: 'design-patterns-architecture-en', technologyKeys: ['prisma'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-sqlalchemy-fr', documentKey: 'skill-sqlalchemy', locale: 'fr', name: 'SQLAlchemy', since: '2022-12-12', skillCategoryKey: 'design-patterns-architecture-fr', technologyKeys: ['sqlalchemy', 'alembic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-sqlalchemy-en', documentKey: 'skill-sqlalchemy', locale: 'en', name: 'SQLAlchemy', since: '2022-12-12', skillCategoryKey: 'design-patterns-architecture-en', technologyKeys: ['sqlalchemy', 'alembic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },

    { key: 'skill-sql-fr', documentKey: 'skill-sql', locale: 'fr', name: 'SQL', since: '2016-01-01', skillCategoryKey: 'bases-donnees-fr', technologyKeys: ['sql', 'postgresql', 'mysql'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-sql-en', documentKey: 'skill-sql', locale: 'en', name: 'SQL', since: '2016-01-01', skillCategoryKey: 'bases-donnees-en', technologyKeys: ['sql', 'postgresql', 'mysql'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-postgresql-fr', documentKey: 'skill-postgresql', locale: 'fr', name: 'PostgreSQL', since: '2019-01-01', skillCategoryKey: 'bases-donnees-fr', technologyKeys: ['postgresql', 'postgis'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-postgresql-en', documentKey: 'skill-postgresql', locale: 'en', name: 'PostgreSQL', since: '2019-01-01', skillCategoryKey: 'bases-donnees-en', technologyKeys: ['postgresql', 'postgis'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-mysql-fr', documentKey: 'skill-mysql', locale: 'fr', name: 'MySQL', since: '2020-03-01', skillCategoryKey: 'bases-donnees-fr', technologyKeys: ['mysql'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-mysql-en', documentKey: 'skill-mysql', locale: 'en', name: 'MySQL', since: '2020-03-01', skillCategoryKey: 'bases-donnees-en', technologyKeys: ['mysql'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },

    { key: 'skill-pytest-fr', documentKey: 'skill-pytest', locale: 'fr', name: 'Pytest', since: '2019-01-01', skillCategoryKey: 'qualite-tests-fr', technologyKeys: ['pytest'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-pytest-en', documentKey: 'skill-pytest', locale: 'en', name: 'Pytest', since: '2019-01-01', skillCategoryKey: 'qualite-tests-en', technologyKeys: ['pytest'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-cypress-fr', documentKey: 'skill-cypress', locale: 'fr', name: 'Cypress', since: '2019-01-01', skillCategoryKey: 'qualite-tests-fr', technologyKeys: ['cypress'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-cypress-en', documentKey: 'skill-cypress', locale: 'en', name: 'Cypress', since: '2019-01-01', skillCategoryKey: 'qualite-tests-en', technologyKeys: ['cypress'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-docker-fr', documentKey: 'skill-docker', locale: 'fr', name: 'Docker', since: '2022-12-12', skillCategoryKey: 'devops-fr', technologyKeys: ['docker', 'docker-compose'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-docker-en', documentKey: 'skill-docker', locale: 'en', name: 'Docker', since: '2022-12-12', skillCategoryKey: 'devops-en', technologyKeys: ['docker', 'docker-compose'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-ci-fr', documentKey: 'skill-ci-cd', locale: 'fr', name: 'CI/CD', since: '2020-03-01', skillCategoryKey: 'devops-fr', technologyKeys: ['gitlab-ci', 'github-actions'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-ci-en', documentKey: 'skill-ci-cd', locale: 'en', name: 'CI/CD', since: '2020-03-01', skillCategoryKey: 'devops-en', technologyKeys: ['gitlab-ci', 'github-actions'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },

    { key: 'skill-pandas-fr', documentKey: 'skill-pandas', locale: 'fr', name: 'Pandas', since: '2016-01-01', skillCategoryKey: 'data-science-fr', technologyKeys: ['pandas', 'numpy', 'scipy', 'matplotlib'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-pandas-en', documentKey: 'skill-pandas', locale: 'en', name: 'Pandas', since: '2016-01-01', skillCategoryKey: 'data-science-en', technologyKeys: ['pandas', 'numpy', 'scipy', 'matplotlib'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-matlab-fr', documentKey: 'skill-matlab', locale: 'fr', name: 'MATLAB', since: '2016-01-01', skillCategoryKey: 'data-science-fr', technologyKeys: ['matlab'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-matlab-en', documentKey: 'skill-matlab', locale: 'en', name: 'MATLAB', since: '2016-01-01', skillCategoryKey: 'data-science-en', technologyKeys: ['matlab'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-r-fr', documentKey: 'skill-r', locale: 'fr', name: 'R', since: '2016-01-01', skillCategoryKey: 'data-science-fr', technologyKeys: ['r-lang'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-r-en', documentKey: 'skill-r', locale: 'en', name: 'R', since: '2016-01-01', skillCategoryKey: 'data-science-en', technologyKeys: ['r-lang'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-selenium-fr', documentKey: 'skill-selenium', locale: 'fr', name: 'Selenium', since: '2020-03-01', skillCategoryKey: 'outils-environnement-fr', technologyKeys: ['selenium'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
    { key: 'skill-selenium-en', documentKey: 'skill-selenium', locale: 'en', name: 'Selenium', since: '2020-03-01', skillCategoryKey: 'outils-environnement-en', technologyKeys: ['selenium'], dreyfusNotation: { level: 'L2', rating: 2, proficiency: 35 } },
  ],

  hobbyCategories: [
    {
      key: 'hobby-category-reading-fr',
      documentKey: 'hobby-category-reading',
      locale: 'fr',
      name: 'Lecture',
      slug: 'lecture',
      order: 1,
      color: '#4F46E5',
    },
    {
      key: 'hobby-category-reading-en',
      documentKey: 'hobby-category-reading',
      locale: 'en',
      name: 'Reading',
      slug: 'reading',
      order: 1,
      color: '#4F46E5',
    },
    {
      key: 'hobby-category-sports-fr',
      documentKey: 'hobby-category-sports',
      locale: 'fr',
      name: 'Sports',
      slug: 'sports',
      order: 2,
      color: '#16A34A',
    },
    {
      key: 'hobby-category-sports-en',
      documentKey: 'hobby-category-sports',
      locale: 'en',
      name: 'Sports',
      slug: 'sports',
      order: 2,
      color: '#16A34A',
    },
    {
      key: 'hobby-category-bicycle-touring-fr',
      documentKey: 'hobby-category-bicycle-touring',
      locale: 'fr',
      name: 'Voyage a velo',
      slug: 'voyage-a-velo',
      order: 3,
      color: '#0EA5E9',
    },
    {
      key: 'hobby-category-bicycle-touring-en',
      documentKey: 'hobby-category-bicycle-touring',
      locale: 'en',
      name: 'Bicycle Touring',
      slug: 'bicycle-touring',
      order: 3,
      color: '#0EA5E9',
    },
    {
      key: 'hobby-category-travel-fr',
      documentKey: 'hobby-category-travel',
      locale: 'fr',
      name: 'Voyages',
      slug: 'voyages',
      order: 4,
      color: '#F59E0B',
    },
    {
      key: 'hobby-category-travel-en',
      documentKey: 'hobby-category-travel',
      locale: 'en',
      name: 'Travel',
      slug: 'travel',
      order: 4,
      color: '#F59E0B',
    },
  ],

  hobbies: [
    {
      key: 'hobby-reading-krishnamurti-fr',
      documentKey: 'hobby-reading-krishnamurti',
      locale: 'fr',
      name: 'Krishnamurti - Briller de sa propre lumiere',
      slug: 'krishnamurti-briller-de-sa-propre-lumiere',
      description: 'Lecture orientee introspection, clarte de pensee et autonomie intellectuelle.',
      hobbyCategoryKey: 'hobby-category-reading-fr',
    },
    {
      key: 'hobby-reading-krishnamurti-en',
      documentKey: 'hobby-reading-krishnamurti',
      locale: 'en',
      name: 'Krishnamurti - Be a Light unto Yourself',
      slug: 'krishnamurti-be-a-light-unto-yourself',
      description: 'Reading focused on introspection, clarity of thought, and intellectual autonomy.',
      hobbyCategoryKey: 'hobby-category-reading-en',
    },
    {
      key: 'hobby-reading-design-patterns-fr',
      documentKey: 'hobby-reading-design-patterns',
      locale: 'fr',
      name: 'Alexander Shvets - Patrons de conception',
      slug: 'alexander-shvets-patrons-de-conception',
      description: 'Reference de lecture en architecture logicielle et en modeles de conception.',
      hobbyCategoryKey: 'hobby-category-reading-fr',
    },
    {
      key: 'hobby-reading-design-patterns-en',
      documentKey: 'hobby-reading-design-patterns',
      locale: 'en',
      name: 'Alexander Shvets - Design Patterns',
      slug: 'alexander-shvets-design-patterns',
      description: 'Go-to reference book for software architecture and design patterns.',
      hobbyCategoryKey: 'hobby-category-reading-en',
    },
    {
      key: 'hobby-reading-les-fourmis-fr',
      documentKey: 'hobby-reading-les-fourmis',
      locale: 'fr',
      name: 'Bernard Werber - Les Fourmis',
      slug: 'bernard-werber-les-fourmis',
      description: 'Roman marquant melant imagination, science-fiction et reflexion sociale.',
      hobbyCategoryKey: 'hobby-category-reading-fr',
    },
    {
      key: 'hobby-reading-les-fourmis-en',
      documentKey: 'hobby-reading-les-fourmis',
      locale: 'en',
      name: 'Bernard Werber - The Ants',
      slug: 'bernard-werber-the-ants',
      description: 'Influential novel blending imagination, science fiction, and social reflection.',
      hobbyCategoryKey: 'hobby-category-reading-en',
    },
    {
      key: 'hobby-sport-trail-running-fr',
      documentKey: 'hobby-sport-trail-running',
      locale: 'fr',
      name: 'Trail et Running',
      slug: 'trail-et-running',
      description:
        'Marathon de Florence et ultra-trails: Echapee Belle (153km), Ultra-Trail de Corse (110km), Trail des Balcons d Azur (65km), Trail du Ventoux (75km).',
      hobbyCategoryKey: 'hobby-category-sports-fr',
    },
    {
      key: 'hobby-sport-trail-running-en',
      documentKey: 'hobby-sport-trail-running',
      locale: 'en',
      name: 'Trail and Running',
      slug: 'trail-and-running',
      description:
        'Florence Marathon and ultra-trails: Echapee Belle (153km), Corsica Ultra-Trail (110km), Balcons d Azur Trail (65km), Ventoux Trail (75km).',
      hobbyCategoryKey: 'hobby-category-sports-en',
    },
    {
      key: 'hobby-sport-mountaineering-fr',
      documentKey: 'hobby-sport-mountaineering',
      locale: 'fr',
      name: 'Alpinisme',
      slug: 'alpinisme',
      description: 'Ascension du Mont Blanc et ascension du Kilimandjaro.',
      hobbyCategoryKey: 'hobby-category-sports-fr',
    },
    {
      key: 'hobby-sport-mountaineering-en',
      documentKey: 'hobby-sport-mountaineering',
      locale: 'en',
      name: 'Mountaineering',
      slug: 'mountaineering',
      description: 'Mount Blanc ascent and Kilimanjaro ascent.',
      hobbyCategoryKey: 'hobby-category-sports-en',
    },
    {
      key: 'hobby-sport-gr-fr',
      documentKey: 'hobby-sport-gr',
      locale: 'fr',
      name: 'Grande randonnee (GR)',
      slug: 'grande-randonnee-gr',
      description: 'Traversee du GR20 et du GR10 orientale.',
      hobbyCategoryKey: 'hobby-category-sports-fr',
    },
    {
      key: 'hobby-sport-gr-en',
      documentKey: 'hobby-sport-gr',
      locale: 'en',
      name: 'Long-distance Hiking (GR)',
      slug: 'long-distance-hiking-gr',
      description: 'Crossing of the GR20 and the eastern GR10 routes.',
      hobbyCategoryKey: 'hobby-category-sports-en',
    },
    {
      key: 'hobby-sport-tmb-fr',
      documentKey: 'hobby-sport-tmb',
      locale: 'fr',
      name: 'Tour du Mont-Blanc (TMB)',
      slug: 'tour-du-mont-blanc-tmb',
      description: 'Tour complet du Massif du Mont-Blanc.',
      hobbyCategoryKey: 'hobby-category-sports-fr',
    },
    {
      key: 'hobby-sport-tmb-en',
      documentKey: 'hobby-sport-tmb',
      locale: 'en',
      name: 'Tour du Mont Blanc (TMB)',
      slug: 'tour-du-mont-blanc-tmb',
      description: 'Full loop around the Mont Blanc massif.',
      hobbyCategoryKey: 'hobby-category-sports-en',
    },
    {
      key: 'hobby-bike-europe-fr',
      documentKey: 'hobby-bike-europe',
      locale: 'fr',
      name: 'Traversee multi-pays a velo',
      slug: 'traversee-multi-pays-a-velo',
      description: 'Traversee de la France, de l Italie et de la Croatie pendant 3 mois.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-fr',
    },
    {
      key: 'hobby-bike-europe-en',
      documentKey: 'hobby-bike-europe',
      locale: 'en',
      name: 'Cross-country Bicycle Tour',
      slug: 'cross-country-bicycle-tour',
      description: 'Three-month bicycle crossing through France, Italy, and Croatia.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-en',
    },
    {
      key: 'hobby-bike-marseille-pyrenees-fr',
      documentKey: 'hobby-bike-marseille-pyrenees',
      locale: 'fr',
      name: 'Marseille - Pyrenees a velo',
      slug: 'marseille-pyrenees-a-velo',
      description: 'Itineraire longue distance a velo entre Marseille et les Pyrenees.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-fr',
    },
    {
      key: 'hobby-bike-marseille-pyrenees-en',
      documentKey: 'hobby-bike-marseille-pyrenees',
      locale: 'en',
      name: 'Marseille to Pyrenees by Bike',
      slug: 'marseille-to-pyrenees-by-bike',
      description: 'Long-distance cycling route from Marseille to the Pyrenees.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-en',
    },
    {
      key: 'hobby-bike-marseille-dunkerque-fr',
      documentKey: 'hobby-bike-marseille-dunkerque',
      locale: 'fr',
      name: 'Marseille - Dunkerque en autonomie',
      slug: 'marseille-dunkerque-en-autonomie',
      description: 'Parcours en solitaire et en autonomie complete de Marseille a Dunkerque.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-fr',
    },
    {
      key: 'hobby-bike-marseille-dunkerque-en',
      documentKey: 'hobby-bike-marseille-dunkerque',
      locale: 'en',
      name: 'Marseille to Dunkirk, Solo and Self-supported',
      slug: 'marseille-to-dunkirk-solo-self-supported',
      description: 'Solo, fully self-supported ride from Marseille to Dunkirk.',
      hobbyCategoryKey: 'hobby-category-bicycle-touring-en',
    },
    {
      key: 'hobby-travel-canada-fr',
      documentKey: 'hobby-travel-canada',
      locale: 'fr',
      name: 'Canada (1 an)',
      slug: 'canada-1-an',
      description: 'Une annee de vie au Canada.',
      hobbyCategoryKey: 'hobby-category-travel-fr',
    },
    {
      key: 'hobby-travel-canada-en',
      documentKey: 'hobby-travel-canada',
      locale: 'en',
      name: 'Canada (1 year)',
      slug: 'canada-1-year',
      description: 'One full year living in Canada.',
      hobbyCategoryKey: 'hobby-category-travel-en',
    },
    {
      key: 'hobby-travel-texas-fr',
      documentKey: 'hobby-travel-texas',
      locale: 'fr',
      name: 'Texas (6 mois)',
      slug: 'texas-6-mois',
      description: 'Six mois de vie et d immersion au Texas.',
      hobbyCategoryKey: 'hobby-category-travel-fr',
    },
    {
      key: 'hobby-travel-texas-en',
      documentKey: 'hobby-travel-texas',
      locale: 'en',
      name: 'Texas (6 months)',
      slug: 'texas-6-months',
      description: 'Six months of living and immersion in Texas.',
      hobbyCategoryKey: 'hobby-category-travel-en',
    },
    {
      key: 'hobby-travel-brazil-fr',
      documentKey: 'hobby-travel-brazil',
      locale: 'fr',
      name: 'Bresil (2 mois)',
      slug: 'bresil-2-mois',
      description: 'Deux mois de voyage et de decouverte au Bresil.',
      hobbyCategoryKey: 'hobby-category-travel-fr',
    },
    {
      key: 'hobby-travel-brazil-en',
      documentKey: 'hobby-travel-brazil',
      locale: 'en',
      name: 'Brazil (2 months)',
      slug: 'brazil-2-months',
      description: 'Two months of travel and discovery in Brazil.',
      hobbyCategoryKey: 'hobby-category-travel-en',
    },
  ],

  educations: [
    {
      key: 'education-high-school-fr',
      documentKey: 'education-high-school',
      locale: 'fr',
      institution: 'Lycee Laetitia Bonaparte',
      title: 'Baccalaureat Scientifique Mention Bien',
      slug: 'baccalaureat-scientifique-mention-bien',
      startDate: '2010-07-01',
      endDate: '2010-07-01',
      location: 'Ajaccio, Corse',
    },
    {
      key: 'education-high-school-en',
      documentKey: 'education-high-school',
      locale: 'en',
      institution: 'Lycee Laetitia Bonaparte',
      title: 'French Scientific Baccalaureate with Honors',
      slug: 'french-scientific-baccalaureate-with-honors',
      startDate: '2010-07-01',
      endDate: '2010-07-01',
      location: 'Ajaccio, Corsica',
    },
    {
      key: 'education-bachelor-fr',
      documentKey: 'education-bachelor-ergonomics-motor-performance',
      locale: 'fr',
      institution: 'Universite de Corse et Aix-Marseille Universite',
      title: 'Licence Ergonomie et performance motrice',
      slug: 'licence-ergonomie-performance-motrice',
      resume:
        'Formation scientifique en ergonomie et performance motrice visant a comprendre et optimiser le mouvement humain (sportif, sedentaire ou en situation de handicap) en integrant les dimensions biomecaniques, cognitives, physiologiques, sociales et environnementales. Acquisition de competences en demarche scientifique, metrologie et analyse des comportements moteurs, appliquees a la conception d equipements et d espaces ainsi qu a l amelioration des conditions de travail via l analyse des facteurs organisationnels et humains.',
      startDate: '2010-09-01',
      endDate: '2013-07-01',
      location: 'Corte et Marseille',
    },
    {
      key: 'education-bachelor-en',
      documentKey: 'education-bachelor-ergonomics-motor-performance',
      locale: 'en',
      institution: 'University of Corsica and Aix-Marseille University',
      title: "Bachelor's Degree in Ergonomics and Motor Performance",
      slug: 'bachelor-ergonomics-motor-performance',
      resume:
        'Scientific training in ergonomics and motor performance focused on understanding and optimizing human movement (athletes, sedentary people, or people with disabilities) through biomechanical, cognitive, physiological, social, and environmental factors. Developed skills in scientific methodology, metrology, and motor behavior analysis, applied to equipment and space design as well as to improving working conditions through organizational and human factors.',
      startDate: '2010-09-01',
      endDate: '2013-07-01',
      location: 'Corte and Marseille',
    },
    {
      key: 'education-master-fr',
      documentKey: 'education-master-engineering-ergonomics',
      locale: 'fr',
      institution: 'Aix-Marseille Universite',
      title: 'Master Ingenierie et Ergonomie',
      slug: 'master-ingenierie-ergonomie',
      resume:
        'Master oriente ingenierie et ergonomie du mouvement humain, combinant analyse biomecanique, instrumentation experimentale, traitement du signal, analyse de donnees sous MATLAB et statistiques appliquees avec R. La formation integre aussi la conception de produits et d environnements (CAO, realite virtuelle, IA), la gestion de projet et les enjeux organisationnels, afin de concevoir des solutions performantes, durables et centrees utilisateur.',
      startDate: '2013-09-01',
      endDate: '2015-09-01',
      location: 'Marseille',
    },
    {
      key: 'education-master-en',
      documentKey: 'education-master-engineering-ergonomics',
      locale: 'en',
      institution: 'Aix-Marseille University',
      title: "Master's Degree in Engineering and Ergonomics",
      slug: 'masters-degree-engineering-ergonomics',
      resume:
        'Master program focused on engineering and human movement ergonomics, combining biomechanical analysis, experimental instrumentation, signal processing, data analysis with MATLAB, and applied statistics with R. It also covers product and environment design (CAD, virtual reality, AI), project management, and organizational challenges to build high-performance, sustainable, and user-centered solutions.',
      startDate: '2013-09-01',
      endDate: '2015-09-01',
      location: 'Marseille',
    },
  ],

  professionalExperiences: [
    {
      key: 'xp-decathlon-fr',
      documentKey: 'xp-decathlon',
      locale: 'fr',
      companyName: 'Decathlon',
      slug: 'decathlon-rd',
      position: 'Ingenieur R&D Biomecanique',
      startDate: '2016-01-01',
      endDate: '2019-12-31',
      location: 'France',
      missions: 'Pilotage de projets R&D biomecanique multi-sports: protocoles experimentaux, analyses statistiques, visualisation et outillage interne.',
      resume:
        'Livraison de GUI utilisables par des non-developpeurs, rapports scientifiques/professionnels et scripts de generation automatique de rapports.',
      technologyKeys: ['python', 'matlab', 'r-lang', 'pandas', 'numpy', 'scipy', 'matplotlib'],
    },
    {
      key: 'xp-decathlon-en',
      documentKey: 'xp-decathlon',
      locale: 'en',
      companyName: 'Decathlon',
      slug: 'decathlon-rd',
      position: 'Biomechanics R&D Engineer',
      startDate: '2016-01-01',
      endDate: '2018-12-31',
      location: 'France',
      missions:
        'Led multi-sport biomechanics R&D projects: experimental protocols, statistical analyses, visualization, and internal tooling.',
      resume:
        'Delivered GUI tools usable by non-developers, scientific/professional reports, and automated reporting scripts.',
      technologyKeys: ['python', 'matlab', 'r-lang', 'pandas', 'numpy', 'scipy', 'matplotlib'],
    },
    {
      key: 'xp-stilog-fr',
      documentKey: 'xp-stilog',
      locale: 'fr',
      companyName: 'Stilog',
      slug: 'stilog',
      position: 'Developpeur Full-Stack',
      startDate: '2022-05-06',
      endDate: '2022-08-10',
      location: 'France',
      missions:
        'Developpement de fonctionnalites pour clients industrie/defense et amorce de migration d un outil legacy vers une application web moderne.',
      resume:
        'Conception UML/MERISE, modelisation BDD PostgreSQL, developpements Angular/Flask et premiers ecrans fonctionnels avec tests de base.',
      technologyKeys: ['angular', 'python', 'flask', 'postgresql', 'cypress', 'pytest', 'black', 'prettier'],
    },
    {
      key: 'xp-stilog-en',
      documentKey: 'xp-stilog',
      locale: 'en',
      companyName: 'Stilog',
      slug: 'stilog',
      position: 'Full-Stack Developer',
      startDate: '2022-05-06',
      endDate: '2022-08-10',
      location: 'France',
      missions:
        'Developed features for industry/defense clients and initiated migration of a legacy tool to a modern web application.',
      resume:
        'Designed UML/MERISE models, modeled PostgreSQL databases, implemented Angular/Flask features, and delivered first functional screens with baseline tests.',
      technologyKeys: ['angular', 'python', 'flask', 'postgresql', 'cypress', 'pytest', 'black', 'prettier'],
    },
    {
      key: 'xp-eron-sante-fr',
      documentKey: 'xp-eron-sante',
      locale: 'fr',
      companyName: 'Eron Sante',
      slug: 'eron-sante',
      position: 'Developpeur Frontend Mobile',
      startDate: '2021-04-01',
      endDate: '2022-04-30',
      location: 'France',
      missions:
        'Developpement mobile Angular/Ionic, automatisation de taches metier, reporting SQL/Metabase et mise en place de pipelines GitLab.',
      resume:
        'Livraison d une app mobile publique, integration Aircall vers Google Sheets et robot Selenium en production sur VPS Ubuntu.',
      technologyKeys: ['angular', 'ionic', 'python', 'selenium', 'pandas', 'mysql', 'firebase', 'google-sheets-api', 'cypress', 'gitlab-ci'],
    },
    {
      key: 'xp-eron-sante-en',
      documentKey: 'xp-eron-sante',
      locale: 'en',
      companyName: 'Eron Sante',
      slug: 'eron-sante',
      position: 'Mobile Frontend Developer',
      startDate: '2021-04-01',
      endDate: '2022-04-30',
      location: 'France',
      missions:
        'Built Angular/Ionic mobile features, automated business tasks, produced SQL/Metabase reporting, and set up GitLab pipelines.',
      resume:
        'Delivered a public mobile app, integrated Aircall with Google Sheets, and deployed a Selenium bot in production on an Ubuntu VPS.',
      technologyKeys: ['angular', 'ionic', 'python', 'selenium', 'pandas', 'mysql', 'firebase', 'google-sheets-api', 'cypress', 'gitlab-ci'],
    },
    {
      key: 'xp-simplon-fr',
      documentKey: 'xp-simplon',
      locale: 'fr',
      companyName: 'Simplon',
      slug: 'alternance-simplon',
      position: 'Alternant Developpeur Full-Stack',
      startDate: '2021-04-01',
      endDate: '2022-04-30',
      location: 'France',
      missions:
        'Realisation du projet fil rouge myhappywallet: conception UML/MERISE, developpement full-stack, documentation et deploiement.',
      resume:
        'Backend Node.js TypeScript/Express/Prisma, frontend React, CI GitLab, deploiement sur VPS OVH et documentation technique complete.',
      technologyKeys: ['typescript', 'nodejs', 'express', 'prisma', 'react', 'mysql', 'gitlab-ci'],
    },
    {
      key: 'xp-simplon-en',
      documentKey: 'xp-simplon',
      locale: 'en',
      companyName: 'Simplon',
      slug: 'alternance-simplon',
      position: 'Full-Stack Developer Apprentice',
      startDate: '2021-04-01',
      endDate: '2022-04-30',
      location: 'France',
      missions:
        'Delivered the myhappywallet capstone project: UML/MERISE design, full-stack development, documentation, and deployment.',
      resume:
        'Built Node.js TypeScript/Express/Prisma backend, React frontend, GitLab CI pipeline, OVH VPS deployment, and full technical documentation.',
      technologyKeys: ['typescript', 'nodejs', 'express', 'prisma', 'react', 'mysql', 'gitlab-ci'],
    },
    {
      key: 'xp-natural-solutions-fr',
      documentKey: 'xp-natural-solutions',
      locale: 'fr',
      companyName: 'Natural Solutions',
      slug: 'natural-solutions',
      position: 'Developpeur Full-Stack',
      startDate: '2022-08-12',
      location: 'France',
      missions:
        'Conception, evolution et maintenance d applications naturalistes open source (GeoNature et modules), avec responsabilites backend, frontend, data et exploitation.',
      resume:
        'Developpements Angular/Python, migrations SQL, tests Pytest, CI/CD GitHub Actions/GitLab, deploiements continus et contribution aux projets GeoNature.',
      technologyKeys: [
        'python',
        'typescript',
        'angular',
        'angular-material',
        'rxjs',
        'leaflet',
        'bootstrap',
        'flask',
        'sqlalchemy',
        'alembic',
        'marshmallow',
        'celery',
        'gunicorn',
        'postgresql',
        'postgis',
        'pytest',
        'cypress',
        'docker',
        'docker-compose',
        'github-actions',
        'gitlab-ci',
        'prettier',
        'eslint',
      ],
    },
    {
      key: 'xp-natural-solutions-en',
      documentKey: 'xp-natural-solutions',
      locale: 'en',
      companyName: 'Natural Solutions',
      slug: 'natural-solutions',
      position: 'Full-Stack Developer',
      startDate: '2022-08-12',
      location: 'France',
      missions:
        'Designed, evolved, and maintained open-source biodiversity applications (GeoNature and modules), with responsibilities across backend, frontend, data, and operations.',
      resume:
        'Implemented Angular/Python features, SQL migrations, Pytest test suites, CI/CD with GitHub Actions/GitLab, continuous deployments, and core contributions to GeoNature projects.',
      technologyKeys: [
        'python',
        'typescript',
        'angular',
        'angular-material',
        'rxjs',
        'leaflet',
        'bootstrap',
        'flask',
        'sqlalchemy',
        'alembic',
        'marshmallow',
        'celery',
        'gunicorn',
        'postgresql',
        'postgis',
        'pytest',
        'cypress',
        'docker',
        'docker-compose',
        'github-actions',
        'gitlab-ci',
        'prettier',
        'eslint',
      ],
    },
  ],

  projects: [
    {
      key: 'project-myhappywallet',
      documentKey: 'project-myhappywallet',
      locale: 'fr',
      title: 'myhappywallet',
      slug: 'myhappywallet',
      description: 'Application full-stack de gestion de budget realisee en fil rouge de formation.',
      body:
        'Conception UML/MERISE, backend Node.js TypeScript + Express + Prisma, frontend React, deploiement VPS via GitLab CI.',
      technologyKeys: ['typescript', 'nodejs', 'express', 'prisma', 'react', 'mysql', 'gitlab-ci'],
    },
    {
      key: 'project-myhappywallet-en',
      documentKey: 'project-myhappywallet',
      locale: 'en',
      title: 'myhappywallet',
      slug: 'myhappywallet',
      description: 'Full-stack budget management application delivered as a capstone project.',
      body:
        'UML/MERISE design, Node.js TypeScript + Express + Prisma backend, React frontend, and VPS deployment through GitLab CI.',
      technologyKeys: ['typescript', 'nodejs', 'express', 'prisma', 'react', 'mysql', 'gitlab-ci'],
    },
    {
      key: 'project-geonature-core',
      documentKey: 'project-geonature-core',
      locale: 'fr',
      title: 'GeoNature (core)',
      link: 'https://github.com/PnX-SI/GeoNature',
      description: 'Application coeur de la suite GeoNature pour la gestion de donnees naturalistes.',
      body:
        'Routes API, import/synthese, pagination/filtrage, migrations SQL, tests et contributions frontend Angular.',
      technologyKeys: ['python', 'angular', 'flask', 'sqlalchemy', 'alembic', 'postgresql', 'postgis', 'pytest', 'github-actions', 'docker'],
    },
    {
      key: 'project-geonature-core-en',
      documentKey: 'project-geonature-core',
      locale: 'en',
      title: 'GeoNature (core)',
      link: 'https://github.com/PnX-SI/GeoNature',
      description: 'Core application of the GeoNature suite for biodiversity data management.',
      body:
        'Implemented API routes, import/synthesis features, pagination/filtering, SQL migrations, tests, and Angular frontend contributions.',
      technologyKeys: ['python', 'angular', 'flask', 'sqlalchemy', 'alembic', 'postgresql', 'postgis', 'pytest', 'github-actions', 'docker'],
    },
    {
      key: 'project-geonature-citizen',
      documentKey: 'project-geonature-citizen',
      locale: 'fr',
      title: 'GeoNature-citizen',
      link: 'https://github.com/PnX-SI/GeoNature-citizen',
      description: 'Portail de participation citoyenne de la suite GeoNature.',
      body:
        'Ameliorations UX de validation d observations, autocompletion taxonomique, i18n et composants Angular.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'postgresql', 'github-actions'],
    },
    {
      key: 'project-geonature-citizen-en',
      documentKey: 'project-geonature-citizen',
      locale: 'en',
      title: 'GeoNature-citizen',
      link: 'https://github.com/PnX-SI/GeoNature-citizen',
      description: 'Citizen science portal of the GeoNature suite.',
      body:
        'Delivered UX improvements for observation validation, taxonomic autocomplete, i18n handling, and Angular components.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'postgresql', 'github-actions'],
    },
    {
      key: 'project-monitoring',
      documentKey: 'project-monitoring',
      locale: 'fr',
      title: 'gn_module_monitoring',
      link: 'https://github.com/PnX-SI/gn_module_monitoring',
      description: 'Module de suivi/monitoring: formulaires dynamiques, permissions et workflows metier.',
      body:
        'Refactoring massif front/back, adaptation des modeles, evolution des routes et gouvernance de qualite CI.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'sqlalchemy', 'postgresql', 'gitlab-ci', 'prettier', 'eslint'],
    },
    {
      key: 'project-monitoring-en',
      documentKey: 'project-monitoring',
      locale: 'en',
      title: 'gn_module_monitoring',
      link: 'https://github.com/PnX-SI/gn_module_monitoring',
      description: 'Monitoring module with dynamic forms, permissions, and business workflows.',
      body:
        'Performed major frontend/backend refactoring, adapted data models, evolved routes, and improved CI quality governance.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'sqlalchemy', 'postgresql', 'gitlab-ci', 'prettier', 'eslint'],
    },
    {
      key: 'project-export',
      documentKey: 'project-export',
      locale: 'fr',
      title: 'gn_module_export',
      link: 'https://github.com/PnX-SI/gn_module_export',
      description: 'Module d export de donnees naturalistes avec gestion fine des droits.',
      body:
        'Implementation de logique export backend, controle d acces, optimisation de requetes SQLAlchemy et adaptations front.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql', 'angular'],
    },
    {
      key: 'project-export-en',
      documentKey: 'project-export',
      locale: 'en',
      title: 'gn_module_export',
      link: 'https://github.com/PnX-SI/gn_module_export',
      description: 'Biodiversity data export module with fine-grained access control.',
      body:
        'Implemented backend export logic, access control, SQLAlchemy query optimizations, and related frontend updates.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql', 'angular'],
    },
    {
      key: 'project-taxhub',
      documentKey: 'project-taxhub',
      locale: 'fr',
      title: 'TaxHub',
      link: 'https://github.com/PnX-SI/TaxHub',
      description: 'Gestion taxonomique et services associes dans l ecosysteme GeoNature.',
      body: 'Optimisation de routes taxonomiques backend et chargement de relations imbriquees.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql'],
    },
    {
      key: 'project-taxhub-en',
      documentKey: 'project-taxhub',
      locale: 'en',
      title: 'TaxHub',
      link: 'https://github.com/PnX-SI/TaxHub',
      description: 'Taxonomy management and related services within the GeoNature ecosystem.',
      body: 'Optimized backend taxonomic routes and nested relation loading.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql'],
    },
    {
      key: 'project-usershub',
      documentKey: 'project-usershub',
      locale: 'fr',
      title: 'UsersHub',
      link: 'https://github.com/PnX-SI/UsersHub',
      description: 'Gestion des utilisateurs et permissions dans l ecosysteme GeoNature.',
      body: 'Robustification de la gestion d erreurs backend sur des routes CRUD.',
      technologyKeys: ['python', 'flask', 'postgresql'],
    },
    {
      key: 'project-usershub-en',
      documentKey: 'project-usershub',
      locale: 'en',
      title: 'UsersHub',
      link: 'https://github.com/PnX-SI/UsersHub',
      description: 'User and permission management within the GeoNature ecosystem.',
      body: 'Hardened backend error handling on CRUD routes.',
      technologyKeys: ['python', 'flask', 'postgresql'],
    },
    {
      key: 'project-geocam',
      documentKey: 'project-geocam',
      locale: 'fr',
      title: 'GeoCam',
      link: 'https://www.natural-solutions.eu/geocam',
      description: 'Application interne de suivi d especes par pieges photographiques.',
      body: 'Integration de besoins metier terrain et evolutions applicatives sur stack Angular/Python.',
      technologyKeys: ['angular', 'python', 'postgresql'],
    },
    {
      key: 'project-geocam-en',
      documentKey: 'project-geocam',
      locale: 'en',
      title: 'GeoCam',
      link: 'https://www.natural-solutions.eu/geocam',
      description: 'Internal application for species monitoring through camera traps.',
      body: 'Integrated field business needs and delivered application evolutions on an Angular/Python stack.',
      technologyKeys: ['angular', 'python', 'postgresql'],
    },
  ],

  notationThemes: [
    {
      locale: 'fr',
      colorL1: '#334155',
      colorL2: '#A16207',
      colorL3: '#166534',
      colorL4: '#4338CA',
      colorL5: '#B91C1C',
    },
    {
      locale: 'en',
      colorL1: '#334155',
      colorL2: '#A16207',
      colorL3: '#166534',
      colorL4: '#4338CA',
      colorL5: '#B91C1C',
    },
  ],
};
