import type {
  ProjectSnapshot,
} from "./types";

export const projectsSectionContent = {
  title: "نماذج من المشروعات والدراسات الاستشارية",
  homeIntroduction:
    "نماذج مرتبطة بالشركة وأفكار استشارية مقترحة. إدراج النماذج المرتبطة لا يعني بالضرورة أن قوام المسار نفذها، والنماذج المقترحة أفكار غير منفذة.",
  associatedNotice:
    "إدراج هذه النماذج بوصفها مرتبطة لا يعني بالضرورة أن قوام المسار نفذها.",
  proposedNotice:
    "النماذج الخمسة التالية أفكار استشارية مقترحة وغير منفذة، وتعرض نطاقات عمل مستهدفة لا مشروعات منجزة.",
  introduction:
    "تعكس المشروعات والدراسات التالية تنوع المجالات التي تعمل فيها قوام المسار للاستشارات المالية والإدارية، أو تستهدف تطوير خدماتها فيها، بما يشمل التخطيط الاستراتيجي، والدراسات الاقتصادية، وتنمية رأس المال البشري، والتطوير المؤسسي، وبحوث السوق ودعم اتخاذ القرار.",
  professionalValueTitle: "القيمة المهنية للمشروعات والدراسات",
  professionalValueParagraphs: [
    "تتمثل القيمة المهنية لهذه النماذج في توضيح مجالات استشارية متنوعة ونطاقات عمل ممكنة في التخطيط والدراسات والتطوير المؤسسي وتنمية رأس المال البشري.",
    "ويُعرض كل نموذج وفق تصنيفه؛ فإدراج النموذج المرتبط لا يعني بالضرورة أن قوام المسار نفذه، والنموذج المقترح فكرة استشارية غير منفذة.",
  ],
};

// نماذج مرتبطة بالشركة؛ لا يقدم المصدر دليلًا يثبت تنفيذها فعليًا.
export const associatedProjects = [
  {
    id: 1,
    slug: "medina-awareness-campaigns-2024",
    title: "مشروع الحملات التثقيفية والتوعوية بمنطقة المدينة المنورة لعام 2024م",
    associatedEntity: "أمانة منطقة المدينة المنورة",
    description:
      "يتعلق المشروع بتخطيط وتنظيم الحملات التثقيفية والتوعوية، وتحديد الفئات المستهدفة والرسائل الاتصالية والأنشطة المناسبة، مع تطوير مؤشرات لقياس مستوى الوصول والتفاعل والأثر التوعوي.",
  },
  {
    id: 2,
    slug: "medina-border-forces-leadership-programs",
    title: "مشروع برامج قيادة حرس الحدود بمنطقة المدينة المنورة",
    associatedEntity: "قيادة حرس الحدود بمنطقة المدينة المنورة",
    description:
      "مشروع يرتبط بإعداد وتطوير البرامج الموجهة إلى الجهة المستفيدة، وتحديد أهدافها ومتطلباتها ومخرجاتها وآليات تنفيذها وتقييمها، وفق طبيعة البرامج ونطاق التكليف الفعلي.",
  },
  {
    id: 3,
    slug: "imam-turki-reserve",
    title: "مشروع محمية الإمام تركي",
    sector: "البيئة والتنمية المستدامة",
    description:
      "مشروع يرتبط بمحمية الإمام تركي، ويمكن أن يشمل بحسب نطاق التكليف الدراسات الاستراتيجية والتشغيلية، وتحليل الاحتياجات المؤسسية، ودعم التخطيط للمبادرات التطويرية وتعزيز الكفاءة والاستدامة.",
  },
  {
    id: 4,
    slug: "medina-five-year-workforce-needs-study",
    title:
      "مشروع دراسة احتياجات منطقة المدينة المنورة من الوظائف خلال السنوات الخمس القادمة",
    sector: "سوق العمل وتنمية رأس المال البشري",
    description:
      "دراسة استشرافية تستهدف تحليل اتجاهات الطلب على الوظائف والتخصصات والمهارات المستقبلية في منطقة المدينة المنورة خلال خمس سنوات، من خلال دراسة المؤشرات الاقتصادية والقطاعية، وتحديد الفجوات بين العرض والطلب، ودعم التخطيط للتوظيف والتأهيل المهني.",
  },
  {
    id: 5,
    slug: "medina-charity-needs-forecast",
    title: "مشروع التنبؤ باحتياجات جمعية البر بمنطقة المدينة المنورة",
    sector: "القطاع غير الربحي والتنمية الاجتماعية",
    description:
      "دراسة تستهدف استشراف احتياجات الجمعية المستقبلية، وتحليل المتغيرات المؤثرة فيها، وبناء تقديرات وسيناريوهات تدعم التخطيط الاستراتيجي والتشغيلي وتخصيص الموارد وفق الأولويات المؤسسية. ويحدد نوع الاحتياجات محل التنبؤ وفق نطاق الدراسة المعتمد.",
  },
];

// أفكار استشارية مقترحة؛ لا تُعرض بوصفها مشروعات منفذة.
export const proposedConsultingModels = [
  {
    id: 6,
    slug: "commercial-service-complex-feasibility-study",
    title:
      "مشروع دراسة الجدوى الاقتصادية والمالية لمجمع تجاري وخدمي بمنطقة المدينة المنورة",
    sector: "الاستثمار والتطوير العقاري",
    description:
      "إعداد دراسة جدوى متكاملة لتقييم الفرص الاستثمارية، تشمل تحليل السوق والطلب المتوقع، وتقدير التكاليف الاستثمارية والتشغيلية، وإعداد التوقعات المالية والتدفقات النقدية، وتقييم البدائل باستخدام المؤشرات المالية وتحليل الحساسية والمخاطر.",
  },
  {
    id: 7,
    slug: "service-establishment-strategic-operational-plan",
    title: "مشروع إعداد الخطة الاستراتيجية والتشغيلية لإحدى المنشآت الخدمية",
    sector: "الاستشارات الإدارية والاستراتيجية",
    description:
      "تطوير خطة استراتيجية متكاملة انطلاقًا من تشخيص الوضع المؤسسي وتحليل البيئة الداخلية والخارجية، وصياغة الأهداف والمبادرات الاستراتيجية، وإعداد الخطط التشغيلية ومؤشرات الأداء وآليات متابعة التنفيذ.",
  },
  {
    id: 8,
    slug: "nonprofit-governance-risk-model",
    title:
      "مشروع تطوير منظومة الحوكمة وإدارة المخاطر لإحدى الجمعيات الأهلية",
    sector: "الحوكمة والقطاع غير الربحي",
    description:
      "تصميم إطار متكامل للحوكمة المؤسسية، ومراجعة السياسات والإجراءات، وتحديد الصلاحيات والمسؤوليات، وإعداد سجل المخاطر المؤسسية وخطط المعالجة، بما يدعم الشفافية والمساءلة وكفاءة العمل المؤسسي.",
  },
  {
    id: 9,
    slug: "organizational-restructuring-human-resources",
    title:
      "مشروع إعادة الهيكلة التنظيمية وتطوير الموارد البشرية لإحدى المؤسسات",
    sector: "التطوير التنظيمي ورأس المال البشري",
    description:
      "دراسة الهيكل التنظيمي القائم، وتحليل الوظائف والأعباء التشغيلية، وتحديد الفجوات التنظيمية، وتطوير الأدلة الوظيفية والسياسات الإدارية، وتصميم مؤشرات الأداء وبرامج تطوير الكفاءات البشرية والقيادية.",
  },
  {
    id: 10,
    slug: "tourism-hospitality-investment-opportunities",
    title:
      "مشروع دراسة الفرص الاستثمارية الواعدة في قطاع السياحة والضيافة بمنطقة المدينة المنورة",
    sector: "الدراسات الاقتصادية والاستثمارية",
    description:
      "إعداد دراسة سوقية واستثمارية لتحليل اتجاهات الطلب والعرض في قطاع السياحة والضيافة، وتحديد الفرص الاستثمارية المحتملة، وتقييم جاذبيتها الاقتصادية ومخاطرها، وتقديم توصيات للمستثمرين بشأن البدائل الأكثر ملاءمة للمتغيرات السوقية.",
  },
];

export const allProjects: ProjectSnapshot[] = [
  {
    id: 1,
    slug: "medina-awareness-campaigns-2024",
    title: associatedProjects[0].title,
    kind: "associated",
    associatedEntity: associatedProjects[0].associatedEntity,
    sector: "التثقيف والتوعية",
    shortDescription: associatedProjects[0].description,
    scope: [
      "تخطيط وتنظيم الحملات التثقيفية والتوعوية.",
      "تحديد الفئات المستهدفة والرسائل الاتصالية والأنشطة المناسبة.",
      "تطوير مؤشرات لقياس مستوى الوصول والتفاعل والأثر التوعوي.",
    ],
    relatedSlugs: [
      "medina-border-forces-leadership-programs",
      "medina-five-year-workforce-needs-study",
      "medina-charity-needs-forecast",
    ],
    visual: "campaign",
  },
  {
    id: 2,
    slug: "medina-border-forces-leadership-programs",
    title: associatedProjects[1].title,
    kind: "associated",
    associatedEntity: associatedProjects[1].associatedEntity,
    sector: "تطوير القيادات والبرامج التدريبية",
    shortDescription: associatedProjects[1].description,
    scope: [
      "إعداد وتطوير البرامج الموجهة إلى الجهة المستفيدة.",
      "تحديد أهدافها ومتطلباتها ومخرجاتها.",
      "آليات تنفيذ البرامج وتقييمها وفق نطاق التكليف الفعلي.",
    ],
    relatedSlugs: [
      "organizational-restructuring-human-resources",
      "service-establishment-strategic-operational-plan",
      "medina-awareness-campaigns-2024",
    ],
    visual: "leadership",
  },
  {
    id: 3,
    slug: "imam-turki-reserve",
    title: associatedProjects[2].title,
    kind: "associated",
    sector: associatedProjects[2].sector,
    shortDescription: associatedProjects[2].description,
    scope: [
      "الدراسات الاستراتيجية والتشغيلية بحسب نطاق التكليف.",
      "تحليل الاحتياجات المؤسسية.",
      "دعم التخطيط للمبادرات التطويرية وتعزيز الكفاءة والاستدامة.",
    ],
    relatedSlugs: [
      "tourism-hospitality-investment-opportunities",
      "medina-five-year-workforce-needs-study",
      "service-establishment-strategic-operational-plan",
    ],
    visual: "nature",
  },
  {
    id: 4,
    slug: "medina-five-year-workforce-needs-study",
    title: associatedProjects[3].title,
    kind: "associated",
    sector: associatedProjects[3].sector,
    shortDescription: associatedProjects[3].description,
    scope: [
      "تحليل اتجاهات الطلب على الوظائف والتخصصات والمهارات المستقبلية.",
      "دراسة المؤشرات الاقتصادية والقطاعية.",
      "تحديد الفجوات بين العرض والطلب.",
      "دعم التخطيط للتوظيف والتأهيل المهني.",
    ],
    relatedSlugs: [
      "medina-charity-needs-forecast",
      "organizational-restructuring-human-resources",
      "medina-border-forces-leadership-programs",
    ],
    visual: "workforce",
  },
  {
    id: 5,
    slug: "medina-charity-needs-forecast",
    title: associatedProjects[4].title,
    kind: "associated",
    sector: associatedProjects[4].sector,
    shortDescription: associatedProjects[4].description,
    scope: [
      "استشراف احتياجات الجمعية المستقبلية.",
      "تحليل المتغيرات المؤثرة فيها.",
      "بناء تقديرات وسيناريوهات لدعم التخطيط وتخصيص الموارد.",
      "تحديد نوع الاحتياجات وفق نطاق الدراسة المعتمد.",
    ],
    relatedSlugs: [
      "nonprofit-governance-risk-model",
      "organizational-restructuring-human-resources",
      "medina-five-year-workforce-needs-study",
    ],
    visual: "charity",
  },
  {
    id: 6,
    slug: "commercial-service-complex-feasibility-study",
    title: proposedConsultingModels[0].title,
    kind: "proposed",
    sector: proposedConsultingModels[0].sector,
    shortDescription: proposedConsultingModels[0].description,
    scope: [
      "تحليل السوق والطلب المتوقع.",
      "تقدير التكاليف الاستثمارية والتشغيلية.",
      "إعداد التوقعات المالية والتدفقات النقدية.",
      "تقييم البدائل والمؤشرات المالية وتحليل الحساسية والمخاطر.",
    ],
    relatedSlugs: [
      "tourism-hospitality-investment-opportunities",
      "service-establishment-strategic-operational-plan",
      "medina-five-year-workforce-needs-study",
    ],
    visual: "feasibility",
  },
  {
    id: 7,
    slug: "service-establishment-strategic-operational-plan",
    title: proposedConsultingModels[1].title,
    kind: "proposed",
    sector: proposedConsultingModels[1].sector,
    shortDescription: proposedConsultingModels[1].description,
    scope: [
      "تشخيص الوضع المؤسسي وتحليل البيئة الداخلية والخارجية.",
      "صياغة الأهداف والمبادرات الاستراتيجية.",
      "إعداد الخطط التشغيلية ومؤشرات الأداء وآليات متابعة التنفيذ.",
    ],
    relatedSlugs: [
      "organizational-restructuring-human-resources",
      "commercial-service-complex-feasibility-study",
      "nonprofit-governance-risk-model",
    ],
    visual: "strategy",
  },
  {
    id: 8,
    slug: "nonprofit-governance-risk-model",
    title: proposedConsultingModels[2].title,
    kind: "proposed",
    sector: proposedConsultingModels[2].sector,
    shortDescription: proposedConsultingModels[2].description,
    scope: [
      "تصميم إطار متكامل للحوكمة المؤسسية.",
      "مراجعة السياسات والإجراءات وتحديد الصلاحيات والمسؤوليات.",
      "إعداد سجل المخاطر المؤسسية وخطط المعالجة.",
    ],
    relatedSlugs: [
      "organizational-restructuring-human-resources",
      "medina-charity-needs-forecast",
      "service-establishment-strategic-operational-plan",
    ],
    visual: "governance",
  },
  {
    id: 9,
    slug: "organizational-restructuring-human-resources",
    title: proposedConsultingModels[3].title,
    kind: "proposed",
    sector: proposedConsultingModels[3].sector,
    shortDescription: proposedConsultingModels[3].description,
    scope: [
      "دراسة الهيكل التنظيمي القائم وتحليل الوظائف والأعباء التشغيلية.",
      "تحديد الفجوات التنظيمية وتطوير الأدلة الوظيفية والسياسات الإدارية.",
      "تصميم مؤشرات الأداء وبرامج تطوير الكفاءات البشرية والقيادية.",
    ],
    relatedSlugs: [
      "service-establishment-strategic-operational-plan",
      "medina-border-forces-leadership-programs",
      "nonprofit-governance-risk-model",
    ],
    visual: "organization",
  },
  {
    id: 10,
    slug: "tourism-hospitality-investment-opportunities",
    title: proposedConsultingModels[4].title,
    kind: "proposed",
    sector: proposedConsultingModels[4].sector,
    shortDescription: proposedConsultingModels[4].description,
    scope: [
      "تحليل اتجاهات الطلب والعرض في قطاع السياحة والضيافة.",
      "تحديد الفرص الاستثمارية المحتملة وتقييم جاذبيتها ومخاطرها.",
      "تقديم توصيات للمستثمرين بشأن البدائل الأكثر ملاءمة للمتغيرات السوقية.",
    ],
    relatedSlugs: [
      "commercial-service-complex-feasibility-study",
      "medina-five-year-workforce-needs-study",
      "service-establishment-strategic-operational-plan",
    ],
    visual: "tourism",
  },
];

export function getProjectBySlug(slug: string) {
  return allProjects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project: ProjectSnapshot) {
  return project.relatedSlugs
    .map((slug) => getProjectBySlug(slug))
    .filter((item): item is ProjectSnapshot => Boolean(item))
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);
}