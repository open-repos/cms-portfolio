import { Core } from '@strapi/strapi';
import {
  SeedData,
  seedData,
  TechTypeSeed,
  TechnologySeed,
  SkillCategorySeed,
  SkillSeed,
  HobbyCategorySeed,
  HobbySeed,
  EducationSeed,
  ProfessionalExperienceSeed,
  ProjectSeed,
  NotationThemeSeed,
} from './seed-data';

type AnyEntity = Record<string, any>;

type Ctx = {
  techTypesByKey: Map<string, AnyEntity>;
  technologiesByKey: Map<string, AnyEntity>;
  skillCategoriesByKey: Map<string, AnyEntity>;
  hobbyCategoriesByKey: Map<string, AnyEntity>;
  documentIdsByUidAndKey: Map<string, string>;
};

function withLocale<T extends Record<string, any>>(data: T, locale?: string): T {
  if (!locale) return data;
  return { ...data, locale };
}

function docMapKey(uid: string, documentKey: string): string {
  return `${uid}::${documentKey}`;
}

function getDocumentIdFromCtx(
  ctx: Ctx,
  uid: string,
  item: { documentKey?: string }
): string | undefined {
  if (!item.documentKey) return undefined;
  return ctx.documentIdsByUidAndKey.get(docMapKey(uid, item.documentKey));
}

function rememberDocumentIdInCtx(
  ctx: Ctx,
  uid: string,
  item: { documentKey?: string },
  entity: AnyEntity | null | undefined
) {
  if (!item.documentKey) return;
  if (typeof entity?.documentId !== 'string') return;
  ctx.documentIdsByUidAndKey.set(docMapKey(uid, item.documentKey), entity.documentId);
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 160);
}

async function findFirst(
  strapi: Core.Strapi,
  uid: string,
  filters: Record<string, unknown>
): Promise<AnyEntity | null> {
  const documentsApi = (strapi as any).documents?.(uid);
  const locale = typeof filters.locale === 'string' ? filters.locale : undefined;
  const docFilters = { ...filters } as Record<string, unknown>;
  delete docFilters.locale;

  if (documentsApi?.findFirst) {
    const baseQuery = {
      ...(Object.keys(docFilters).length ? { filters: docFilters } : {}),
      ...(locale ? { locale } : {}),
    };

    const draft = (await documentsApi.findFirst({
      ...baseQuery,
      status: 'draft',
    })) as AnyEntity | null;
    if (draft) return draft;

    const published = (await documentsApi.findFirst({
      ...baseQuery,
      status: 'published',
    })) as AnyEntity | null;
    if (published) return published;
  }

  const rows = (await strapi.entityService.findMany(uid as any, {
    filters,
    // Include drafts for idempotent seed reruns.
    publicationState: 'preview',
    limit: 1,
  } as any)) as AnyEntity[] | AnyEntity | null;

  if (!rows) return null;
  if (Array.isArray(rows)) return rows[0] ?? null;
  return rows;
}

async function createOne(
  strapi: Core.Strapi,
  uid: string,
  data: Record<string, unknown>
): Promise<AnyEntity> {
  const payload = { ...data } as Record<string, unknown>;
  const locale = typeof payload.locale === 'string' ? payload.locale : undefined;
  const documentId = typeof payload.documentId === 'string' ? payload.documentId : undefined;

  delete payload.locale;
  delete payload.documentId;

  const documentsApi = (strapi as any).documents?.(uid);
  if (documentsApi?.create) {
    // Guard against duplicate draft creation when a locale already exists in this document.
    if (locale && documentId && documentsApi.findFirst) {
      const existingDraft = (await documentsApi.findFirst({
        documentId,
        locale,
        status: 'draft',
      })) as AnyEntity | null;
      if (existingDraft) return existingDraft;

      const existingPublished = (await documentsApi.findFirst({
        documentId,
        locale,
        status: 'published',
      })) as AnyEntity | null;
      if (existingPublished) return existingPublished;
    }

    return (await documentsApi.create({
      data: payload,
      ...(locale ? { locale } : {}),
      ...(documentId ? { documentId } : {}),
      // Important: avoid implicit publish flows during seed.
      status: 'draft',
    })) as AnyEntity;
  }

  // Fallback for environments where document service is unavailable.
  return (await strapi.entityService.create(uid as any, { data } as any)) as AnyEntity;
}

async function seedTechTypes(strapi: Core.Strapi, data: TechTypeSeed[], ctx: Ctx) {
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const existing = await findFirst(strapi, 'api::tech-type.tech-type', { slug });
    const entity =
      existing ??
      (await createOne(strapi, 'api::tech-type.tech-type', {
        name: item.name,
        slug,
        ...(item.color ? { color: item.color } : {}),
      }));

    ctx.techTypesByKey.set(item.key, entity);
  }
}

async function seedTechnologies(strapi: Core.Strapi, data: TechnologySeed[], ctx: Ctx) {
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const existing = await findFirst(strapi, 'api::technology.technology', { slug });

    const techTypeId = item.technologyTypeKey
      ? ctx.techTypesByKey.get(item.technologyTypeKey)?.id
      : undefined;

    const entity =
      existing ??
      (await createOne(strapi, 'api::technology.technology', {
        name: item.name,
        slug,
        ...(techTypeId ? { technology_type: techTypeId } : {}),
        ...(item.colorTag ? { color_tag: item.colorTag } : {}),
        ...(item.colorText ? { color_text: item.colorText } : {}),
      }));

    ctx.technologiesByKey.set(item.key, entity);
  }
}

async function seedSkillCategories(strapi: Core.Strapi, data: SkillCategorySeed[], ctx: Ctx) {
  const uid = 'api::skill-category.skill-category';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);

    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      ctx.skillCategoriesByKey.set(item.key, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const entity =
      await createOne(
        strapi,
        uid,
        withLocale(
          {
            name: item.name,
            slug,
            ...(typeof item.order === 'number' ? { order: item.order } : {}),
            ...(documentId ? { documentId } : {}),
          },
          item.locale
        )
      );

    ctx.skillCategoriesByKey.set(item.key, entity);
    rememberDocumentIdInCtx(ctx, uid, item, entity);
  }
}

async function seedSkills(strapi: Core.Strapi, data: SkillSeed[], ctx: Ctx) {
  const uid = 'api::skill.skill';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);
    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const skillCategoryId = item.skillCategoryKey
      ? ctx.skillCategoriesByKey.get(item.skillCategoryKey)?.id
      : undefined;

    const technologyIds = (item.technologyKeys ?? [])
      .map((k) => ctx.technologiesByKey.get(k)?.id)
      .filter((id): id is number => typeof id === 'number');

    const created = await createOne(
      strapi,
      uid,
      withLocale(
        {
          name: item.name,
          slug,
          ...(documentId ? { documentId } : {}),
          ...(item.since ? { since: item.since } : {}),
          ...(skillCategoryId ? { skill_category: skillCategoryId } : {}),
          ...(technologyIds.length ? { technologies: { set: technologyIds } } : {}),
          ...(item.dreyfusNotation
            ? {
                dreyfus_notation: {
                  level: item.dreyfusNotation.level,
                  rating: item.dreyfusNotation.rating,
                  proficiency: item.dreyfusNotation.proficiency,
                },
              }
            : {}),
        },
        item.locale
      )
    );
    rememberDocumentIdInCtx(ctx, uid, item, created);
  }
}

async function seedHobbyCategories(strapi: Core.Strapi, data: HobbyCategorySeed[], ctx: Ctx) {
  const uid = 'api::hobby-category.hobby-category';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);

    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      ctx.hobbyCategoriesByKey.set(item.key, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const entity =
      await createOne(
        strapi,
        uid,
        withLocale(
          {
            name: item.name,
            slug,
            order: item.order,
            ...(item.color ? { color: item.color } : {}),
            ...(documentId ? { documentId } : {}),
          },
          item.locale
        )
      );

    ctx.hobbyCategoriesByKey.set(item.key, entity);
    rememberDocumentIdInCtx(ctx, uid, item, entity);
  }
}

async function seedHobbies(strapi: Core.Strapi, data: HobbySeed[], ctx: Ctx) {
  const uid = 'api::hobby.hobby';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.name);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);
    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const hobbyCategoryId = item.hobbyCategoryKey
      ? ctx.hobbyCategoriesByKey.get(item.hobbyCategoryKey)?.id
      : undefined;

    const created = await createOne(
      strapi,
      uid,
      withLocale(
        {
          name: item.name,
          slug,
          ...(documentId ? { documentId } : {}),
          description: item.description,
          ...(hobbyCategoryId ? { hobby_category: hobbyCategoryId } : {}),
        },
        item.locale
      )
    );
    rememberDocumentIdInCtx(ctx, uid, item, created);
  }
}

async function seedEducations(strapi: Core.Strapi, data: EducationSeed[]) {
  const uid = 'api::education.education';
  const localCtx = {
    documentIdsByUidAndKey: new Map<string, string>(),
  };
  for (const item of data) {
    const slug = item.slug ?? slugify(item.title);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);
    if (existing) {
      if (item.documentKey && typeof existing.documentId === 'string') {
        localCtx.documentIdsByUidAndKey.set(docMapKey(uid, item.documentKey), existing.documentId);
      }
      continue;
    }

    const documentId = item.documentKey
      ? localCtx.documentIdsByUidAndKey.get(docMapKey(uid, item.documentKey))
      : undefined;

    const created = await createOne(
      strapi,
      uid,
      withLocale(
        {
          institution: item.institution,
          title: item.title,
          slug,
          ...(documentId ? { documentId } : {}),
          location: item.location,
          start_date: item.startDate,
          ...(item.endDate ? { end_date: item.endDate } : {}),
          ...(item.resume ? { resume: item.resume } : {}),
        },
        item.locale
      )
    );
    if (item.documentKey && typeof created?.documentId === 'string') {
      localCtx.documentIdsByUidAndKey.set(docMapKey(uid, item.documentKey), created.documentId);
    }
  }
}

async function seedProfessionalExperiences(
  strapi: Core.Strapi,
  data: ProfessionalExperienceSeed[],
  ctx: Ctx
) {
  const uid = 'api::professional-experience.professional-experience';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.companyName);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);
    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const technologyIds = (item.technologyKeys ?? [])
      .map((k) => ctx.technologiesByKey.get(k)?.id)
      .filter((id): id is number => typeof id === 'number');

    const created = await createOne(
      strapi,
      uid,
      withLocale(
        {
          company_name: item.companyName,
          slug,
          ...(documentId ? { documentId } : {}),
          location: item.location,
          start_date: item.startDate,
          missions: item.missions,
          resume: item.resume,
          ...(item.endDate ? { end_date: item.endDate } : {}),
          ...(item.position ? { position: item.position } : {}),
          ...(technologyIds.length ? { technologies: { set: technologyIds } } : {}),
        },
        item.locale
      )
    );
    rememberDocumentIdInCtx(ctx, uid, item, created);
  }
}

async function seedProjects(strapi: Core.Strapi, data: ProjectSeed[], ctx: Ctx) {
  const uid = 'api::project.project';
  for (const item of data) {
    const slug = item.slug ?? slugify(item.title);
    const filters: Record<string, unknown> = item.locale ? { slug, locale: item.locale } : { slug };
    const existing = await findFirst(strapi, uid, filters);
    if (existing) {
      rememberDocumentIdInCtx(ctx, uid, item, existing);
      continue;
    }

    const documentId = getDocumentIdFromCtx(ctx, uid, item);

    const technologyIds = (item.technologyKeys ?? [])
      .map((k) => ctx.technologiesByKey.get(k)?.id)
      .filter((id): id is number => typeof id === 'number');

    const created = await createOne(
      strapi,
      uid,
      withLocale(
        {
          title: item.title,
          slug,
          ...(documentId ? { documentId } : {}),
          ...(item.description ? { description: item.description } : {}),
          ...(item.body ? { body: item.body } : {}),
          ...(item.link ? { link: item.link } : {}),
          ...(item.pubDate ? { pubDate: item.pubDate } : {}),
          ...(technologyIds.length ? { technologies: { set: technologyIds } } : {}),
        },
        item.locale
      )
    );
    rememberDocumentIdInCtx(ctx, uid, item, created);
  }
}

async function seedNotationTheme(strapi: Core.Strapi, data: NotationThemeSeed[]) {
  for (const item of data) {
    const filters: Record<string, unknown> = item.locale ? { locale: item.locale } : {};
    const existing = await findFirst(strapi, 'api::notation-theme.notation-theme', filters);

    const payload = withLocale(
      {
        ...(item.colorL1 ? { color_L1: item.colorL1 } : {}),
        ...(item.colorL2 ? { color_L2: item.colorL2 } : {}),
        ...(item.colorL3 ? { color_L3: item.colorL3 } : {}),
        ...(item.colorL4 ? { color_L4: item.colorL4 } : {}),
        ...(item.colorL5 ? { color_L5: item.colorL5 } : {}),
        ...(item.dreyfusSummaryMd ? { dreyfus_summary_md: item.dreyfusSummaryMd } : {}),
      },
      item.locale
    );

    if (!existing) {
      await createOne(strapi, 'api::notation-theme.notation-theme', payload);
      continue;
    }

    await strapi.entityService.update('api::notation-theme.notation-theme' as any, existing.id, {
      data: payload,
    } as any);
  }
}

export async function runSeed(strapi: Core.Strapi, customData?: SeedData) {
  const data = customData ?? seedData;

  const ctx: Ctx = {
    techTypesByKey: new Map(),
    technologiesByKey: new Map(),
    skillCategoriesByKey: new Map(),
    hobbyCategoriesByKey: new Map(),
    documentIdsByUidAndKey: new Map(),
  };

  await seedTechTypes(strapi, data.techTypes, ctx);
  await seedTechnologies(strapi, data.technologies, ctx);
  await seedSkillCategories(strapi, data.skillCategories, ctx);
  await seedSkills(strapi, data.skills, ctx);
  await seedHobbyCategories(strapi, data.hobbyCategories, ctx);
  await seedHobbies(strapi, data.hobbies, ctx);
  await seedEducations(strapi, data.educations);
  await seedProfessionalExperiences(strapi, data.professionalExperiences, ctx);
  await seedProjects(strapi, data.projects, ctx);
  await seedNotationTheme(strapi, data.notationThemes);
}
