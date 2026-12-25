import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import ts from "typescript";

const root = process.cwd();
const sources = {
  existing: path.join(root, "services-source.md"),
  consulting: path.join(root, "consulting-services-source.md"),
};
const dataPath = path.join(root, "src", "content", "services.ts");

for (const sourcePath of Object.values(sources)) {
  if (!fs.existsSync(sourcePath)) {
    throw new Error(`${path.basename(sourcePath)} is missing`);
  }
}

const rawSources = Object.fromEntries(
  Object.entries(sources).map(([key, sourcePath]) => [
    key,
    fs.readFileSync(sourcePath, "utf8"),
  ]),
);

const normalize = (text) =>
  text
    .replace(/\\/g, "")
    .replace(/[*#_]/g, "")
    .replace(/قوائم المسار/g, "قوام المسار")
    .replace(/\s+/g, " ")
    .replace(/\s+([،.])/g, "$1")
    .trim();

const normalizedSources = Object.fromEntries(
  Object.entries(rawSources).map(([key, source]) => [key, normalize(source)]),
);
const dataSource = fs.readFileSync(dataPath, "utf8");
const transpiled = ts.transpileModule(dataSource, {
  compilerOptions: {
    target: ts.ScriptTarget.ES2020,
    module: ts.ModuleKind.CommonJS,
  },
}).outputText;

const moduleRecord = { exports: {} };
vm.runInNewContext(transpiled, {
  exports: moduleRecord.exports,
  module: moduleRecord,
  console,
});

const { serviceSpecialties } = moduleRecord.exports;
const expectedSpecialtyIds = [
  "organizational-development",
  "training",
  "qualification-consulting-financing",
  "consulting-services",
];

if (
  !Array.isArray(serviceSpecialties) ||
  serviceSpecialties.length !== expectedSpecialtyIds.length ||
  serviceSpecialties.some(
    (specialty, index) => specialty.id !== expectedSpecialtyIds[index],
  )
) {
  throw new Error("Expected the four approved service specialties in order");
}

const [
  organizational,
  training,
  qualification,
  consulting,
] = serviceSpecialties;

if (!organizational.services || organizational.services.length !== 7) {
  throw new Error("Organizational development must contain 7 services");
}
if (!training.services || training.services.length !== 6) {
  throw new Error("Training must contain 6 services");
}
if (
  !Array.isArray(qualification.categories) ||
  qualification.categories.length !== 4
) {
  throw new Error("Third specialty must contain its existing 4 categories");
}

const qualificationServices = qualification.categories.flatMap(
  (category) => category.services,
);
if (qualificationServices.length !== 12) {
  throw new Error(
    `Third specialty must contain 12 services, received ${qualificationServices.length}`,
  );
}

const expectedConsultingCategories = [
  { id: "consulting-management-strategy", count: 7 },
  { id: "consulting-financial-feasibility", count: 6 },
  { id: "consulting-governance-risk", count: 6 },
  {
    id: "consulting-organizational-development-training",
    count: 7,
  },
];

if (
  !Array.isArray(consulting.subspecialties) ||
  consulting.subspecialties.length !== expectedConsultingCategories.length
) {
  throw new Error("Consulting services must contain 4 subspecialties");
}

for (const [index, expected] of expectedConsultingCategories.entries()) {
  const subspecialty = consulting.subspecialties[index];
  if (
    subspecialty.id !== expected.id ||
    subspecialty.services.length !== expected.count
  ) {
    throw new Error(
      `Consulting subspecialty ${expected.id} must contain ${expected.count} services`,
    );
  }
}

const consultingServices = consulting.subspecialties.flatMap(
  (subspecialty) => subspecialty.services,
);
if (consultingServices.length !== 26) {
  throw new Error(
    `Consulting specialty must contain 26 source-documented services, received ${consultingServices.length}`,
  );
}
if (
  !Array.isArray(consulting.methodology) ||
  consulting.methodology.length !== 5
) {
  throw new Error("Consulting methodology must contain 5 stages");
}

const allServices = [
  ...organizational.services,
  ...training.services,
  ...qualificationServices,
  ...consultingServices,
];

const slugCounts = new Map();
for (const service of allServices) {
  if (!service.description?.trim()) {
    throw new Error(`Missing service description: ${service.title}`);
  }
  slugCounts.set(service.slug, (slugCounts.get(service.slug) ?? 0) + 1);
}

const duplicateSlugs = [...slugCounts]
  .filter(([, count]) => count > 1)
  .map(([slug]) => slug);
if (duplicateSlugs.length) {
  throw new Error(`Duplicate service slugs: ${duplicateSlugs.join(", ")}`);
}

if (allServices.length !== 51) {
  throw new Error(`Expected 51 source-documented services, received ${allServices.length}`);
}

function collectSpecialtyText(specialty) {
  const text = [];
  for (const key of [
    "title",
    "introduction",
    "servicesHeading",
    "closingParagraph",
    "closingStatement",
    "closingTagline",
  ]) {
    if (specialty[key]) text.push(specialty[key]);
  }

  for (const category of [
    ...(specialty.categories ?? []),
    ...(specialty.subspecialties ?? []),
  ]) {
    text.push(category.title);
    if (category.introduction) text.push(category.introduction);
    text.push(...(category.expectedOutputs ?? []));
    for (const service of category.services) {
      text.push(service.title, service.description);
    }
  }

  for (const service of specialty.services ?? []) {
    text.push(service.title, service.description);
  }

  for (const stage of specialty.methodology ?? []) {
    text.push(stage.title, stage.description);
  }
  return text;
}

const missingFromSources = [];
for (const specialty of serviceSpecialties) {
  const sourceKey =
    specialty.id === "consulting-services" ? "consulting" : "existing";
  for (const text of collectSpecialtyText(specialty)) {
    if (!normalizedSources[sourceKey].includes(normalize(text))) {
      missingFromSources.push(text);
    }
  }
}

if (missingFromSources.length) {
  throw new Error(
    `Transferred text missing or changed from its approved source:\n${missingFromSources.map(normalize).join("\n")}`,
  );
}

const referenceConsultingTitles = [
  ...rawSources.consulting.matchAll(/^\s*\d+\.\s+\*\*(.+?):\*\*/gm),
].map((match) => match[1]);
if (
  referenceConsultingTitles.length !== consultingServices.length ||
  referenceConsultingTitles.some(
    (title, index) => normalize(title) !== normalize(consultingServices[index].title),
  )
) {
  throw new Error(
    "Consulting service titles do not match all 27 entries in the approved source",
  );
}

const expectedOutputsSection = rawSources.consulting.match(
  /\*\*المخرجات الاستشارية المتوقعة:\*\*([\s\S]*?)(?=## ثالثًا)/,
)?.[1];
const referenceExpectedOutputs = expectedOutputsSection
  ? [...expectedOutputsSection.matchAll(/^\s*-\s+(.+?)\s*$/gm)].map(
      (match) => match[1],
    )
  : [];
const consultingFinancialSubspecialty = consulting.subspecialties.find(
  (subspecialty) => subspecialty.id === "consulting-financial-feasibility",
);
if (
  !consultingFinancialSubspecialty?.expectedOutputs ||
  referenceExpectedOutputs.length !== 6 ||
  referenceExpectedOutputs.some(
    (output, index) =>
      normalize(output) !==
      normalize(consultingFinancialSubspecialty.expectedOutputs[index]),
  )
) {
  throw new Error(
    "Expected financial consulting outputs do not match the approved source",
  );
}

const referenceMethodologyTitles = [
  ...rawSources.consulting.matchAll(/^### (المرحلة [^\r\n]+)$/gm),
].map((match) => match[1]);
if (
  referenceMethodologyTitles.length !== consulting.methodology.length ||
  referenceMethodologyTitles.some(
    (title, index) =>
      normalize(title) !== normalize(consulting.methodology[index].title),
  )
) {
  throw new Error(
    "Consulting methodology stages do not match the approved source",
  );
}

const sourceNameCorrections = [
  ...(rawSources.existing.match(/قوائم المسار/g) ?? []),
];

console.log(
  JSON.stringify(
    {
      specialties: serviceSpecialties.length,
      organizationalServices: organizational.services.length,
      trainingServices: training.services.length,
      qualificationCategories: qualification.categories.length,
      qualificationServices: qualificationServices.length,
      consultingSubspecialties: consulting.subspecialties.length,
      consultingServices: consultingServices.length,
      consultingMethodologyStages: consulting.methodology.length,
      consultingFinancialOutputs:
        consultingFinancialSubspecialty.expectedOutputs.length,
      totalServices: allServices.length,
      duplicateSlugs: duplicateSlugs.length,
      missingFromSources: missingFromSources.length,
      approvedNameCorrections: sourceNameCorrections.length,
      status: "passed",
    },
    null,
    2,
  ),
);
