import mysql from "mysql2/promise";

const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error("DATABASE_URL is required to seed the TES catalogue.");
}

const services = [
  [
    "structural-steel-detailing",
    "Structural Steel Detailing",
    "Drawing-led steel detailing for coordination and fabrication workflows.",
    1,
  ],
  [
    "3d-modeling",
    "3D Modeling",
    "Coordinated steel modelling to support precise technical visualization and detailing.",
    2,
  ],
  [
    "quantity-takeoff-estimation",
    "Quantity Takeoff & Estimation",
    "Evidence-led quantity takeoffs and estimation outputs for steelwork scopes.",
    3,
  ],
  [
    "shop-drawing-production",
    "Shop Drawing Production",
    "Clear shop-drawing packages to support fabrication and site coordination.",
    4,
  ],
  [
    "ifc-bim-coordination",
    "IFC/BIM Coordination",
    "Structured model coordination using IFC/BIM deliverables where project evidence supports it.",
    5,
  ],
  [
    "fabrication-ready-output",
    "Fabrication-Ready Output",
    "Production-oriented parts, assemblies, schedules, and drawing evidence for downstream fabrication.",
    6,
  ],
];

const projects = [
  {
    slug: "the-place-tukwila",
    title: "The Place Tukwila",
    market: "USA",
    projectType: "Canopy / secondary steel",
    archiveRoot: "USA/D-The Place Tukwila",
    sourceProjectReference: "USA/D-The Place Tukwila|Detailing-Canopy",
    evidenceSummary:
      "The archive audit identifies shop drawings, GA/layout drawings, assembly outputs, parts sheets, takeoff evidence, and IFC/BIM source models. Public presentation is limited to reviewed redacted drawing derivatives.",
    webReadinessScore: 100,
    featuredRank: 1,
    publicationStatus: "published",
    isFeatured: true,
  },
  {
    slug: "fairleigh-street-windsor",
    title: "11 Fairleigh Street Windsor QLD",
    market: "Australia",
    projectType: "Steel / structural engineering project",
    archiveRoot: "Australia/Brenton Ferrier",
    sourceProjectReference:
      "Australia/Brenton Ferrier|11 FAIRLEIGH STREET WINDSOR QLD",
    evidenceSummary:
      "The archive audit identifies GA/layout drawings, fabrication drawings, assembly outputs, takeoff evidence, review/revision signals, and IFC/BIM source models. Public presentation is limited to a reviewed redacted isometric derivative.",
    webReadinessScore: 83,
    featuredRank: 2,
    publicationStatus: "published",
    isFeatured: true,
  },
  {
    slug: "paul-mezzanine",
    title: "Paul Mezzanine",
    market: "Australia",
    projectType: "Mezzanine / access structure",
    archiveRoot: "Australia/Paul",
    sourceProjectReference: "Australia/Paul|D-Mezzanine",
    evidenceSummary:
      "The archive audit identifies assembly outputs, marking plans, takeoff evidence, and IFC/BIM source models. Public presentation is limited to a reviewed redacted mezzanine isometric derivative.",
    webReadinessScore: 75,
    featuredRank: 3,
    publicationStatus: "published",
    isFeatured: true,
  },
  {
    slug: "st-andrews-church-ecc",
    title: "St Andrews Church ECC",
    market: "New Zealand",
    projectType: "Community / religious building",
    archiveRoot: "NewZealand/NZ-Client",
    sourceProjectReference: "NewZealand/NZ-Client|St Andrews Church ECC",
    evidenceSummary:
      "The archive audit identifies shop drawings, GA/layout drawings, fabrication drawings, assemblies, takeoff evidence, and IFC/BIM source models. Public presentation is limited to a reviewed redacted isometric general-arrangement derivative.",
    webReadinessScore: 100,
    featuredRank: 4,
    publicationStatus: "published",
    isFeatured: true,
  },
  {
    slug: "brayse-project-library",
    title: "BRAYSE Project Library",
    market: "USA",
    projectType: "Education / institutional",
    archiveRoot: "USA/BRAYSE",
    sourceProjectReference: "USA/BRAYSE|Archive root portfolio",
    evidenceSummary:
      "The archive audit identifies multiple nested institutional projects with GA drawings, assemblies, takeoff evidence, review signals, and IFC/BIM source models. A reviewed public derivative will be selected at the individual-subproject level.",
    webReadinessScore: 100,
    featuredRank: 5,
    publicationStatus: "selected",
    isFeatured: false,
  },
  {
    slug: "brayse-cerro-coso-community-college",
    title: "Cerro Coso Community College Baseb",
    market: "USA",
    projectType: "Education / institutional structural detail",
    archiveRoot: "USA/BRAYSE",
    sourceProjectReference: "USA/BRAYSE|Cerro Coso Community College Baseb",
    evidenceSummary:
      "The archive audit identifies a BRAYSE nested project with plans, detail sheets, takeoff evidence, and related estimation outputs. Public presentation is limited to one reviewed interior footing and connection-detail derivative.",
    webReadinessScore: 100,
    featuredRank: 5,
    publicationStatus: "published",
    isFeatured: true,
  },
];

const evidenceAssets = [
  {
    projectSlug: "the-place-tukwila",
    archiveRoot: "USA/D-The Place Tukwila",
    sourceFilename: "02_Layouts_Shop_Drawings_The_Place_Tukwila_22-02-26_.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "tukwila-isometric-steel-frame.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
    width: 2208,
    height: 1600,
    caption:
      "Redacted isometric structural drawing presented as detailing evidence.",
    altText:
      "Isometric line drawing of a steel canopy frame with repeated beams and support columns.",
    intendedPageUse: "Featured project hero",
    redactionNotes:
      "Title block, address, client information, revision metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "hero",
    position: 1,
    isFeatured: true,
  },
  {
    projectSlug: "the-place-tukwila",
    archiveRoot: "USA/D-The Place Tukwila",
    sourceFilename: "02_Layouts_Shop_Drawings_The_Place_Tukwila_22-02-26_.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "tukwila-anchor-plan.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/tukwila-anchor-plan_598a5422.webp",
    width: 2109,
    height: 1600,
    caption:
      "Redacted anchor-plan drawing presented as structural layout evidence.",
    altText:
      "Technical line drawing showing a structural anchor layout with dimensions and member callouts.",
    intendedPageUse: "Featured project evidence gallery",
    redactionNotes:
      "Title block, address, client information, revision metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "gallery",
    position: 2,
    isFeatured: false,
  },
  {
    projectSlug: "the-place-tukwila",
    archiveRoot: "USA/D-The Place Tukwila",
    sourceFilename: "02_Layouts_Shop_Drawings_The_Place_Tukwila_22-02-26_.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "tukwila-beam-plan.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/tukwila-beam-plan_cbf12874.webp",
    width: 2134,
    height: 1600,
    caption:
      "Redacted beam-plan drawing presented as layout and detailing evidence.",
    altText:
      "Technical line drawing showing steel beam layout, dimensions, and reference callouts.",
    intendedPageUse: "Featured project evidence gallery",
    redactionNotes:
      "Title block, address, client information, revision metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "gallery",
    position: 3,
    isFeatured: false,
  },
  {
    projectSlug: "the-place-tukwila",
    archiveRoot: "USA/D-The Place Tukwila",
    sourceFilename: "04_Parts_Sheet_1000.dwg-ANSI_D_Advance_Steel.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "tukwila-fabrication-part.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/tukwila-fabrication-part_2810ae08.webp",
    width: 2400,
    height: 1439,
    caption:
      "Redacted fabrication part drawing presented as production-detail evidence.",
    altText:
      "Detailed line drawing of a steel member with repeated hole locations, dimensions, and material callout.",
    intendedPageUse: "Featured project fabrication evidence",
    redactionNotes:
      "Title block, client information, project metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "process",
    position: 4,
    isFeatured: false,
  },
  {
    projectSlug: "fairleigh-street-windsor",
    archiveRoot: "Australia/Brenton Ferrier",
    sourceFilename: "02_GA_Drawings-11_Fairleigh_Windsor-27-02-2026.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "fairleigh-isometric-frame.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/fairleigh-isometric-frame_f3350106.webp",
    width: 2400,
    height: 1502,
    caption:
      "Redacted structural frame isometric presented as general-arrangement evidence.",
    altText:
      "Isometric line drawing of a multi-bay steel frame with beams, columns, and grid callouts.",
    intendedPageUse: "Project index evidence card",
    redactionNotes:
      "Lower-right title block, project address, client metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "hero",
    position: 1,
    isFeatured: true,
  },
  {
    projectSlug: "paul-mezzanine",
    archiveRoot: "Australia/Paul",
    sourceFilename: "04_Marking_Plans-Mezzanine-27-02-2026.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "paul-mezzanine-isometric.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/paul-mezzanine-isometric_fdb46e74.webp",
    width: 2400,
    height: 1591,
    caption:
      "Redacted mezzanine isometric presented as structural coordination evidence.",
    altText:
      "Isometric line drawing of a mezzanine frame with closely spaced joists, perimeter beams, and support columns.",
    intendedPageUse: "Project index evidence card",
    redactionNotes:
      "Lower-right title block, project metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "hero",
    position: 1,
    isFeatured: true,
  },
  {
    projectSlug: "st-andrews-church-ecc",
    archiveRoot: "NewZealand/NZ-Client",
    sourceFilename: "04_GA_Drawings_St_Andrews_Church_ECC__15-12-2025_.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "st-andrews-isometric-frame.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/st-andrews-isometric-frame_2cdf1752.webp",
    width: 2400,
    height: 1468,
    caption:
      "Redacted isometric structural drawing presented as general-arrangement evidence.",
    altText:
      "Isometric line drawing of a structural steel frame with repeated beams, columns, braces, and grid callouts.",
    intendedPageUse: "Project index evidence card",
    redactionNotes:
      "Lower-right title block, company branding, project identifiers, revision metadata, and Autodesk branding are excluded by crop.",
    evidenceRole: "hero",
    position: 1,
    isFeatured: true,
  },
  {
    projectSlug: "brayse-cerro-coso-community-college",
    archiveRoot: "USA/BRAYSE",
    sourceFilename: "011^SFPC-7 DETAILS.pdf",
    sourceFormat: "pdf",
    derivativeFilename: "brayse-footing-connection-detail.webp",
    derivativeType: "cropped-raster-page-region",
    assetType: "drawing",
    storageUrl: "/manus-storage/brayse-footing-connection-detail_d0ade2ce.webp",
    width: 2240,
    height: 1600,
    caption:
      "Redacted interior footing and beam-connection detail presented as structural-detail evidence.",
    altText:
      "Close technical line drawing of a steel column, beam, footing plate, bolt, and reinforcing connection detail.",
    intendedPageUse: "Project index evidence card",
    redactionNotes:
      "The crop excludes the title column, third-party logos, construction-status language, schedule data, geotechnical note, and page identifiers.",
    evidenceRole: "hero",
    position: 1,
    isFeatured: true,
  },
];

const modelAssets = [
  {
    projectSlug: "the-place-tukwila",
    sourceArchiveReference:
      "USA/D-The Place Tukwila canonical IFC converted privately to stripped triangulated GLB",
    derivativeFormat: "glb",
    storageUrl: "/manus-storage/tukwila-structural-frame_87d59253.glb",
    posterStorageUrl:
      "/manus-storage/tukwila-isometric-steel-frame_2893d1cd.webp",
    componentCount: 93,
    performanceBudgetKb: 2500,
    publicationStatus: "published",
    fallbackReady: true,
  },
];

async function upsertService(connection, [slug, name, summary, position]) {
  await connection.execute(
    `INSERT INTO services (slug, name, summary, position, publicationStatus)
     VALUES (?, ?, ?, ?, 'published')
     ON DUPLICATE KEY UPDATE name = VALUES(name), summary = VALUES(summary), position = VALUES(position), publicationStatus = 'published'`,
    [slug, name, summary, position]
  );
  const [rows] = await connection.execute(
    "SELECT id FROM services WHERE slug = ? LIMIT 1",
    [slug]
  );
  return rows[0].id;
}

async function upsertProject(connection, project) {
  await connection.execute(
    `INSERT INTO projects (
      slug, title, market, projectType, archiveRoot, sourceProjectReference,
      evidenceSummary, webReadinessScore, featuredRank, publicationStatus, isFeatured
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      title = VALUES(title), market = VALUES(market), projectType = VALUES(projectType),
      archiveRoot = VALUES(archiveRoot), evidenceSummary = VALUES(evidenceSummary),
      webReadinessScore = VALUES(webReadinessScore), featuredRank = VALUES(featuredRank),
      publicationStatus = VALUES(publicationStatus), isFeatured = VALUES(isFeatured)`,
    [
      project.slug,
      project.title,
      project.market,
      project.projectType,
      project.archiveRoot,
      project.sourceProjectReference,
      project.evidenceSummary,
      project.webReadinessScore,
      project.featuredRank,
      project.publicationStatus,
      project.isFeatured,
    ]
  );
  const [rows] = await connection.execute(
    "SELECT id FROM projects WHERE slug = ? LIMIT 1",
    [project.slug]
  );
  return rows[0].id;
}

async function upsertEvidence(connection, projectId, evidence) {
  await connection.execute(
    `INSERT INTO evidenceAssets (
      projectId, archiveRoot, sourceFilename, sourceFormat, derivativeFilename,
      derivativeType, assetType, storageUrl, mimeType, width, height, caption,
      altText, intendedPageUse, redactionNotes, publicationStatus, redactionReviewed
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'image/webp', ?, ?, ?, ?, ?, ?, 'published', true)
    ON DUPLICATE KEY UPDATE
      projectId = VALUES(projectId), archiveRoot = VALUES(archiveRoot), sourceFilename = VALUES(sourceFilename),
      sourceFormat = VALUES(sourceFormat), derivativeFilename = VALUES(derivativeFilename),
      derivativeType = VALUES(derivativeType), assetType = VALUES(assetType), width = VALUES(width),
      height = VALUES(height), caption = VALUES(caption), altText = VALUES(altText), intendedPageUse = VALUES(intendedPageUse),
      redactionNotes = VALUES(redactionNotes), publicationStatus = 'published', redactionReviewed = true`,
    [
      projectId,
      evidence.archiveRoot,
      evidence.sourceFilename,
      evidence.sourceFormat,
      evidence.derivativeFilename,
      evidence.derivativeType,
      evidence.assetType,
      evidence.storageUrl,
      evidence.width,
      evidence.height,
      evidence.caption,
      evidence.altText,
      evidence.intendedPageUse,
      evidence.redactionNotes,
    ]
  );
  const [rows] = await connection.execute(
    "SELECT id FROM evidenceAssets WHERE storageUrl = ? LIMIT 1",
    [evidence.storageUrl]
  );
  return rows[0].id;
}

async function upsertModel(connection, projectId, model) {
  const [posterRows] = await connection.execute(
    "SELECT id FROM evidenceAssets WHERE storageUrl = ? LIMIT 1",
    [model.posterStorageUrl]
  );
  const posterEvidenceAssetId = posterRows[0]?.id || null;
  const [existingRows] = await connection.execute(
    "SELECT id FROM modelAssets WHERE projectId = ? AND sourceArchiveReference = ? LIMIT 1",
    [projectId, model.sourceArchiveReference]
  );
  const fields = [
    model.derivativeFormat,
    model.storageUrl,
    posterEvidenceAssetId,
    model.componentCount,
    model.performanceBudgetKb,
    model.publicationStatus,
    model.fallbackReady,
  ];
  if (existingRows[0]) {
    await connection.execute(
      "UPDATE modelAssets SET derivativeFormat = ?, storageUrl = ?, posterEvidenceAssetId = ?, componentCount = ?, performanceBudgetKb = ?, publicationStatus = ?, fallbackReady = ? WHERE id = ?",
      [...fields, existingRows[0].id]
    );
    return;
  }
  await connection.execute(
    `INSERT INTO modelAssets (projectId, sourceArchiveReference, derivativeFormat, storageUrl, posterEvidenceAssetId, componentCount, performanceBudgetKb, publicationStatus, fallbackReady)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [projectId, model.sourceArchiveReference, ...fields]
  );
}

async function main() {
  const connection = await mysql.createConnection(databaseUrl);
  try {
    await connection.beginTransaction();
    const serviceIds = new Map();
    for (const service of services) {
      serviceIds.set(service[0], await upsertService(connection, service));
    }

    const projectIds = new Map();
    for (const project of projects) {
      const projectId = await upsertProject(connection, project);
      projectIds.set(project.slug, projectId);
      for (const serviceId of serviceIds.values()) {
        await connection.execute(
          `INSERT INTO projectServices (projectId, serviceId, position)
           VALUES (?, ?, ?)
           ON DUPLICATE KEY UPDATE position = VALUES(position)`,
          [projectId, serviceId, 0]
        );
      }
    }

    for (const evidence of evidenceAssets) {
      const projectId = projectIds.get(evidence.projectSlug);
      if (!projectId)
        throw new Error(`No project ID found for ${evidence.projectSlug}`);
      const evidenceAssetId = await upsertEvidence(
        connection,
        projectId,
        evidence
      );
      await connection.execute(
        `INSERT INTO projectEvidence (projectId, evidenceAssetId, evidenceRole, position, isFeatured)
         VALUES (?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE position = VALUES(position), isFeatured = VALUES(isFeatured)`,
        [
          projectId,
          evidenceAssetId,
          evidence.evidenceRole,
          evidence.position,
          evidence.isFeatured,
        ]
      );
    }

    for (const model of modelAssets) {
      const projectId = projectIds.get(model.projectSlug);
      if (!projectId)
        throw new Error(`No project ID found for model ${model.projectSlug}`);
      await upsertModel(connection, projectId, model);
    }

    await connection.commit();
    console.log(
      `Seeded ${services.length} services, ${projects.length} projects, ${evidenceAssets.length} public derivatives, and ${modelAssets.length} published model derivatives.`
    );
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    await connection.end();
  }
}

await main();
