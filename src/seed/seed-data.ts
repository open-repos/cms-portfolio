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
  // - Les sections non documentees dans _models restent vides (hobbies, educations).

  techTypes: [
    { key: 'front-end', name: 'Front-end', slug: 'front-end', color: '#1E293B' },
    { key: 'back-end', name: 'Back-end', slug: 'back-end', color: '#0F766E' },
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
    { key: 'html5', name: 'HTML5', technologyTypeKey: 'front-end', colorTag: '#E34F26', colorText: '#FFFFFF' },
    { key: 'css3', name: 'CSS3 / SCSS', technologyTypeKey: 'front-end', colorTag: '#1572B6', colorText: '#FFFFFF' },
    { key: 'javascript', name: 'JavaScript', technologyTypeKey: 'front-end', colorTag: '#F7DF1E', colorText: '#111111' },
    { key: 'typescript', name: 'TypeScript', technologyTypeKey: 'front-end', colorTag: '#3178C6', colorText: '#FFFFFF' },
    { key: 'angular', name: 'Angular', technologyTypeKey: 'front-end', colorTag: '#DD0031', colorText: '#FFFFFF' },
    { key: 'angular-material', name: 'Angular Material', technologyTypeKey: 'front-end', colorTag: '#673AB7', colorText: '#FFFFFF' },
    { key: 'rxjs', name: 'RxJS', technologyTypeKey: 'front-end', colorTag: '#B7178C', colorText: '#FFFFFF' },
    { key: 'react', name: 'React', technologyTypeKey: 'front-end', colorTag: '#61DAFB', colorText: '#111111' },
    { key: 'ionic', name: 'Ionic', technologyTypeKey: 'front-end', colorTag: '#3880FF', colorText: '#FFFFFF' },
    { key: 'bootstrap', name: 'Bootstrap', technologyTypeKey: 'front-end', colorTag: '#7952B3', colorText: '#FFFFFF' },
    { key: 'leaflet', name: 'Leaflet', technologyTypeKey: 'front-end', colorTag: '#199900', colorText: '#FFFFFF' },

    { key: 'nodejs', name: 'Node.js', technologyTypeKey: 'back-end', colorTag: '#5FA04E', colorText: '#FFFFFF' },
    { key: 'express', name: 'Express', technologyTypeKey: 'back-end', colorTag: '#000000', colorText: '#FFFFFF' },
    { key: 'python', name: 'Python', technologyTypeKey: 'back-end', colorTag: '#3776AB', colorText: '#FFFFFF' },
    { key: 'flask', name: 'Flask', technologyTypeKey: 'back-end', colorTag: '#111111', colorText: '#FFFFFF' },
    { key: 'alembic', name: 'Alembic', technologyTypeKey: 'back-end', colorTag: '#444444', colorText: '#FFFFFF' },
    { key: 'marshmallow', name: 'Marshmallow', technologyTypeKey: 'back-end', colorTag: '#8B5CF6', colorText: '#FFFFFF' },
    { key: 'celery', name: 'Celery', technologyTypeKey: 'back-end', colorTag: '#37814A', colorText: '#FFFFFF' },
    { key: 'gunicorn', name: 'Gunicorn', technologyTypeKey: 'back-end', colorTag: '#499848', colorText: '#FFFFFF' },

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
    { key: 'front-end-fr', documentKey: 'skill-category-front-end', locale: 'fr', name: 'Front-end', slug: 'front-end', order: 1 },
    { key: 'front-end-en', documentKey: 'skill-category-front-end', locale: 'en', name: 'Front-end', slug: 'front-end', order: 1 },
    { key: 'back-end-fr', documentKey: 'skill-category-back-end', locale: 'fr', name: 'Back-end', slug: 'back-end', order: 2 },
    { key: 'back-end-en', documentKey: 'skill-category-back-end', locale: 'en', name: 'Back-end', slug: 'back-end', order: 2 },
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
    { key: 'skill-html5-fr', documentKey: 'skill-html5', locale: 'fr', name: 'HTML5', since: '2020-01-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['html5'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-html5-en', documentKey: 'skill-html5', locale: 'en', name: 'HTML5', since: '2020-01-01', skillCategoryKey: 'front-end-en', technologyKeys: ['html5'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-css3-fr', documentKey: 'skill-css3-scss', locale: 'fr', name: 'CSS3 / SCSS', since: '2020-01-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['css3'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-css3-en', documentKey: 'skill-css3-scss', locale: 'en', name: 'CSS3 / SCSS', since: '2020-01-01', skillCategoryKey: 'front-end-en', technologyKeys: ['css3'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-javascript-fr', documentKey: 'skill-javascript', locale: 'fr', name: 'JavaScript', since: '2020-01-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['javascript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-javascript-en', documentKey: 'skill-javascript', locale: 'en', name: 'JavaScript', since: '2020-01-01', skillCategoryKey: 'front-end-en', technologyKeys: ['javascript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-typescript-fr', documentKey: 'skill-typescript', locale: 'fr', name: 'TypeScript', since: '2021-09-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['typescript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-typescript-en', documentKey: 'skill-typescript', locale: 'en', name: 'TypeScript', since: '2021-09-01', skillCategoryKey: 'front-end-en', technologyKeys: ['typescript'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-angular-fr', documentKey: 'skill-angular', locale: 'fr', name: 'Angular', since: '2019-01-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['angular', 'angular-material', 'rxjs'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-angular-en', documentKey: 'skill-angular', locale: 'en', name: 'Angular', since: '2019-01-01', skillCategoryKey: 'front-end-en', technologyKeys: ['angular', 'angular-material', 'rxjs'], dreyfusNotation: { level: 'L4', rating: 4, proficiency: 75 } },
    { key: 'skill-react-fr', documentKey: 'skill-react', locale: 'fr', name: 'React', since: '2021-09-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['react'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-react-en', documentKey: 'skill-react', locale: 'en', name: 'React', since: '2021-09-01', skillCategoryKey: 'front-end-en', technologyKeys: ['react'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-ionic-fr', documentKey: 'skill-ionic', locale: 'fr', name: 'Ionic', since: '2020-03-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['ionic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-ionic-en', documentKey: 'skill-ionic', locale: 'en', name: 'Ionic', since: '2020-03-01', skillCategoryKey: 'front-end-en', technologyKeys: ['ionic'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-bootstrap-fr', documentKey: 'skill-bootstrap', locale: 'fr', name: 'Bootstrap', since: '2019-01-01', skillCategoryKey: 'front-end-fr', technologyKeys: ['bootstrap'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-bootstrap-en', documentKey: 'skill-bootstrap', locale: 'en', name: 'Bootstrap', since: '2019-01-01', skillCategoryKey: 'front-end-en', technologyKeys: ['bootstrap'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },

    { key: 'skill-node-fr', documentKey: 'skill-nodejs', locale: 'fr', name: 'Node.js', since: '2021-09-01', skillCategoryKey: 'back-end-fr', technologyKeys: ['nodejs', 'express'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-node-en', documentKey: 'skill-nodejs', locale: 'en', name: 'Node.js', since: '2021-09-01', skillCategoryKey: 'back-end-en', technologyKeys: ['nodejs', 'express'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-python-fr', documentKey: 'skill-python', locale: 'fr', name: 'Python', since: '2016-01-01', skillCategoryKey: 'back-end-fr', technologyKeys: ['python', 'flask'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
    { key: 'skill-python-en', documentKey: 'skill-python', locale: 'en', name: 'Python', since: '2016-01-01', skillCategoryKey: 'back-end-en', technologyKeys: ['python', 'flask'], dreyfusNotation: { level: 'L3', rating: 3, proficiency: 55 } },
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

  hobbyCategories: [],

  hobbies: [],

  educations: [],

  professionalExperiences: [
    {
      key: 'xp-decathlon-fr',
      locale: 'fr',
      companyName: 'Decathlon',
      slug: 'decathlon-rd',
      position: 'Ingenieur R&D Biomecanique',
      startDate: '2016-01-01',
      endDate: '2018-12-31',
      location: 'France',
      missions: 'Pilotage de projets R&D biomecanique multi-sports: protocoles experimentaux, analyses statistiques, visualisation et outillage interne.',
      resume:
        'Livraison de GUI utilisables par des non-developpeurs, rapports scientifiques/professionnels et scripts de generation automatique de rapports.',
      technologyKeys: ['python', 'matlab', 'r-lang', 'pandas', 'numpy', 'scipy', 'matplotlib'],
    },
    {
      key: 'xp-stilog-fr',
      locale: 'fr',
      companyName: 'Stilog',
      slug: 'stilog',
      position: 'Developpeur Full-Stack',
      startDate: '2019-01-01',
      endDate: '2020-02-29',
      location: 'France',
      missions:
        'Developpement de fonctionnalites pour clients industrie/defense et amorce de migration d un outil legacy vers une application web moderne.',
      resume:
        'Conception UML/MERISE, modelisation BDD PostgreSQL, developpements Angular/Flask et premiers ecrans fonctionnels avec tests de base.',
      technologyKeys: ['angular', 'python', 'flask', 'postgresql', 'cypress', 'pytest', 'black', 'prettier'],
    },
    {
      key: 'xp-eron-sante-fr',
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
      key: 'xp-simplon-fr',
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
      key: 'xp-natural-solutions-fr',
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
  ],

  projects: [
    {
      key: 'project-myhappywallet',
      locale: 'fr',
      title: 'myhappywallet',
      slug: 'myhappywallet',
      description: 'Application full-stack de gestion de budget realisee en fil rouge de formation.',
      body:
        'Conception UML/MERISE, backend Node.js TypeScript + Express + Prisma, frontend React, deploiement VPS via GitLab CI.',
      technologyKeys: ['typescript', 'nodejs', 'express', 'prisma', 'react', 'mysql', 'gitlab-ci'],
    },
    {
      key: 'project-geonature-core',
      locale: 'fr',
      title: 'GeoNature (core)',
      link: 'https://github.com/PnX-SI/GeoNature',
      description: 'Application coeur de la suite GeoNature pour la gestion de donnees naturalistes.',
      body:
        'Routes API, import/synthese, pagination/filtrage, migrations SQL, tests et contributions frontend Angular.',
      technologyKeys: ['python', 'angular', 'flask', 'sqlalchemy', 'alembic', 'postgresql', 'postgis', 'pytest', 'github-actions', 'docker'],
    },
    {
      key: 'project-geonature-citizen',
      locale: 'fr',
      title: 'GeoNature-citizen',
      link: 'https://github.com/PnX-SI/GeoNature-citizen',
      description: 'Portail de participation citoyenne de la suite GeoNature.',
      body:
        'Ameliorations UX de validation d observations, autocompletion taxonomique, i18n et composants Angular.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'postgresql', 'github-actions'],
    },
    {
      key: 'project-monitoring',
      locale: 'fr',
      title: 'gn_module_monitoring',
      link: 'https://github.com/PnX-SI/gn_module_monitoring',
      description: 'Module de suivi/monitoring: formulaires dynamiques, permissions et workflows metier.',
      body:
        'Refactoring massif front/back, adaptation des modeles, evolution des routes et gouvernance de qualite CI.',
      technologyKeys: ['angular', 'rxjs', 'python', 'flask', 'sqlalchemy', 'postgresql', 'gitlab-ci', 'prettier', 'eslint'],
    },
    {
      key: 'project-export',
      locale: 'fr',
      title: 'gn_module_export',
      link: 'https://github.com/PnX-SI/gn_module_export',
      description: 'Module d export de donnees naturalistes avec gestion fine des droits.',
      body:
        'Implementation de logique export backend, controle d acces, optimisation de requetes SQLAlchemy et adaptations front.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql', 'angular'],
    },
    {
      key: 'project-taxhub',
      locale: 'fr',
      title: 'TaxHub',
      link: 'https://github.com/PnX-SI/TaxHub',
      description: 'Gestion taxonomique et services associes dans l ecosysteme GeoNature.',
      body: 'Optimisation de routes taxonomiques backend et chargement de relations imbriquees.',
      technologyKeys: ['python', 'flask', 'sqlalchemy', 'postgresql'],
    },
    {
      key: 'project-usershub',
      locale: 'fr',
      title: 'UsersHub',
      link: 'https://github.com/PnX-SI/UsersHub',
      description: 'Gestion des utilisateurs et permissions dans l ecosysteme GeoNature.',
      body: 'Robustification de la gestion d erreurs backend sur des routes CRUD.',
      technologyKeys: ['python', 'flask', 'postgresql'],
    },
    {
      key: 'project-geocam',
      locale: 'fr',
      title: 'GeoCam',
      link: 'https://www.natural-solutions.eu/geocam',
      description: 'Application interne de suivi d especes par pieges photographiques.',
      body: 'Integration de besoins metier terrain et evolutions applicatives sur stack Angular/Python.',
      technologyKeys: ['angular', 'python', 'postgresql'],
    },
  ],

  notationThemes: [],
};
