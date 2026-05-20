// Assessment questions — RIASEC interest + Big Five personality + SJT work style
export interface QuestionOption { text: string; weights: Record<string, number> }
export interface QuestionDef { text: string; type: string; category: string; difficulty: number; options: QuestionOption[] }

export const QUESTIONS: QuestionDef[] = [
  // ═══════════════════════════════════════
  // Interest (10) — Holland RIASEC
  // R=Realistic I=Investigative A=Artistic S=Social E=Enterprising C=Conventional
  // ═══════════════════════════════════════
  { text: 'في وقت فراغك، أي نشاط يجذبك أكثر؟', type: 'forced_choice', category: 'interest', difficulty: 1, options: [
    { text: 'إصلاح أو بناء شيء عملي', weights: { technical: 2, troubleshooting: 1, persistence: 1 } },
    { text: 'قراءة وتحليل موضوع معقد', weights: { analytical: 2, curiosity: 1, research: 1 } },
    { text: 'تصميم أو إبداع محتوى', weights: { creativity: 2, openness: 1, independence: 1 } },
    { text: 'مساعدة شخص يحتاج دعماً', weights: { empathy: 2, service_oriented: 1, patience: 1 } },
  ]},
  { text: 'أي نوع مهمة تفضل في العمل؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'تشغيل وصيانة أجهزة', weights: { technical: 2, troubleshooting: 1, persistence: 1 } },
    { text: 'البحث عن سبب مشكلة', weights: { analytical: 2, logical: 1, research: 1 } },
    { text: 'قيادة فريق نحو هدف', weights: { leadership: 2, decisiveness: 1, extraversion: 1 } },
    { text: 'تنظيم سجلات وبيانات', weights: { organization: 2, mathematical: 1, accuracy: 1 } },
  ]},
  { text: 'أي بيئة عمل تناسبك؟', type: 'forced_choice', category: 'interest', difficulty: 1, options: [
    { text: 'مكان هادئ للتركيز', weights: { independence: 2, methodical: 1, logical: 1 } },
    { text: 'فريق تعاوني نشط', weights: { extraversion: 2, communication: 1, agreeableness: 1 } },
    { text: 'بيئة متغيرة ومرنة', weights: { adaptability: 2, creativity: 1, openness: 1 } },
    { text: 'معايير واضحة ومنظمة', weights: { organization: 2, discipline: 1, compliance: 1 } },
  ]},
  { text: 'أي إنجاز يسعدك أكثر؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'حل مشكلة تقنية معقدة', weights: { troubleshooting: 2, analytical: 1, persistence: 1 } },
    { text: 'تقديم عرض ناجح', weights: { extraversion: 2, communication: 1, leadership: 1 } },
    { text: 'اكتشاف نمط في البيانات', weights: { curiosity: 2, analytical: 1, mathematical: 1 } },
    { text: 'مساعدة شخص في مشكلته', weights: { service_oriented: 2, empathy: 1, communication: 1 } },
  ]},
  { text: 'لو اخترت مشروعاً جانبياً، ماذا يكون؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'أداة أو جهاز عملي', weights: { technical: 2, persistence: 1, troubleshooting: 1 } },
    { text: 'محتوى تعليمي أو إبداعي', weights: { creativity: 2, communication: 1, empathy: 1 } },
    { text: 'تحليل بيانات واستخراج رؤى', weights: { analytical: 2, curiosity: 1, research: 1 } },
    { text: 'مبادرة اجتماعية', weights: { service_oriented: 2, leadership: 1, empathy: 1 } },
  ]},
  { text: 'في الاجتماع، أي دور تفضله؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'طرح الأفكار والمبادرات', weights: { creativity: 2, extraversion: 1, leadership: 1 } },
    { text: 'تسجيل الملاحظات والمتابعة', weights: { organization: 2, detail: 1, methodical: 1 } },
    { text: 'السؤال والتحليل', weights: { critical: 2, curiosity: 1, analytical: 1 } },
    { text: 'التوفيق بين الآراء', weights: { empathy: 2, communication: 1, agreeableness: 1 } },
  ]},
  { text: 'أي تحدٍ تستمتع به؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'بناء نظام من الصفر', weights: { technical: 2, persistence: 1, troubleshooting: 1 } },
    { text: 'تحسين أداء نظام موجود', weights: { analytical: 2, methodical: 1, detail: 1 } },
    { text: 'حماية نظام من التهديدات', weights: { vigilance: 2, critical: 1, compliance: 1 } },
    { text: 'شرح نظام معقد ببساطة', weights: { communication: 2, empathy: 1, service_oriented: 1 } },
  ]},
  { text: 'ماذا تفضل أن تتعلم؟', type: 'forced_choice', category: 'interest', difficulty: 1, options: [
    { text: 'تقنية أو أداة جديدة', weights: { technical: 2, curiosity: 1, logical: 1 } },
    { text: 'تصميم وإبداع', weights: { creativity: 2, openness: 1, independence: 1 } },
    { text: 'قواعد ومعايير مهنية', weights: { compliance: 2, accuracy: 1, detail: 1 } },
    { text: 'إدارة وقيادة', weights: { leadership: 2, planning: 1, communication: 1 } },
  ]},
  { text: 'لو اخترت بين مهمتين، أيهما؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'تأمين ومراجعة دقيقة', weights: { accuracy: 2, detail: 1, vigilance: 1 } },
    { text: 'تصميم تجربة سهلة الاستخدام', weights: { creativity: 2, empathy: 1, service_oriented: 1 } },
    { text: 'إدارة فريق لمشروع', weights: { leadership: 2, coordination: 1, planning: 1 } },
    { text: 'اختبار وضمان الجودة', weights: { detail: 2, methodical: 1, critical: 1 } },
  ]},
  { text: 'أي نوع أهداف تحب تحقيقها؟', type: 'forced_choice', category: 'interest', difficulty: 1, options: [
    { text: 'أهداف تقنية ملموسة', weights: { technical: 2, persistence: 1, detail: 1 } },
    { text: 'أهداف تنظيمية', weights: { organization: 2, mathematical: 1, accuracy: 1 } },
    { text: 'أهداف معرفية', weights: { curiosity: 2, analytical: 1, research: 1 } },
    { text: 'أهداف إنسانية', weights: { service_oriented: 2, empathy: 1, communication: 1 } },
  ]},

  // ═══════════════════════════════════════
  // Personality (12) — Big Five + credibility traps
  // ═══════════════════════════════════════
  { text: 'عند مشكلة معقدة، ماذا تفعل أولاً؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أبحث عن حلول إبداعية', weights: { creativity: 2, openness: 1, curiosity: 1 } },
    { text: 'أتبع خطوات منهجية', weights: { methodical: 2, logical: 1, critical: 1 } },
    { text: 'أبحث مع الزملاء', weights: { agreeableness: 2, communication: 1, empathy: 1 } },
    { text: 'أقرأ وأبحث في المصادر', weights: { research: 2, independence: 1, analytical: 1 } },
  ]},
  { text: 'أفضّل اتباع طرق مجربة دون تجربة جديدة', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نعم، هذا يصفني', weights: { methodical: 2, compliance: 1, discipline: 1 } },
    { text: 'لا، أحب التجربة', weights: { openness: 2, creativity: 1, adaptability: 1 } },
    { text: 'حسب الموقف', weights: { adaptability: 2, analytical: 1, decisiveness: 1 } },
    { text: 'أفضّل ما يحقق النتيجة', weights: { decisiveness: 2, logical: 1, persistence: 1 } },
  ]},
  { text: 'مكتبي وملفاتي مرتبة ومنظمة', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نعم، هذا يصفني', weights: { conscientiousness: 2, organization: 2, discipline: 1 } },
    { text: 'ليس دائماً', weights: { creativity: 2, openness: 1, adaptability: 1 } },
    { text: 'نظرياً نعم، عملياً لا', weights: { adaptability: 1, decisiveness: 1, persistence: 1 } },
    { text: 'أرتّب عند الحاجة فقط', weights: { decisiveness: 2, adaptability: 1, persistence: 1 } },
  ]},
  { text: 'عند اكتشاف خطأ في عملك، ماذا تفعل؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أصلحه فوراً', weights: { conscientiousness: 2, accuracy: 1, discipline: 1 } },
    { text: 'أقيّم أهميته ثم أقرر', weights: { analytical: 2, critical: 1, decisiveness: 1 } },
    { text: 'أوثّقه في قائمة المهام', weights: { organization: 2, planning: 1, methodical: 1 } },
    { text: 'أخبر المسؤول وأطلب توجيهاً', weights: { communication: 2, integrity: 1, compliance: 1 } },
  ]},
  { text: 'في وقت الفراغ، أفضل...', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نشاطاً اجتماعياً', weights: { extraversion: 2, communication: 1, agreeableness: 1 } },
    { text: 'نشاطاً فردياً هادئاً', weights: { independence: 2, analytical: 1, patience: 1 } },
    { text: 'نشاطاً إبداعياً', weights: { creativity: 2, openness: 1, independence: 1 } },
    { text: 'نشاطاً بدنياً', weights: { stress: 2, persistence: 1, discipline: 1 } },
  ]},
  { text: 'في العمل، أفضّل...', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'التفاعل مع الآخرين', weights: { extraversion: 2, communication: 1, service_oriented: 1 } },
    { text: 'العمل بمفردي', weights: { independence: 2, methodical: 1, logical: 1 } },
    { text: 'التناوب حسب المهمة', weights: { adaptability: 2, coordination: 1, decisiveness: 1 } },
    { text: 'العمل ضمن فريق صغير', weights: { agreeableness: 2, communication: 1, empathy: 1 } },
  ]},
  { text: 'عند النقد البناء، ماذا تفعل؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أقبله وأعمل على التحسين', weights: { openness: 2, agreeableness: 1, conscientiousness: 1 } },
    { text: 'أفكر فيه بعمق قبل القرار', weights: { analytical: 2, critical: 1, patience: 1 } },
    { text: 'أشعر بإحباط ثم أتجاوزه', weights: { stress: 1, adaptability: 1, persistence: 1 } },
    { text: 'أشرح وجهتي وأناقش', weights: { communication: 2, decisiveness: 1, critical: 1 } },
  ]},
  { text: 'تحت ضغط العمل، ماذا تفعل؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أحافظ على هدوئي وأرتّب الأولويات', weights: { stress: 2, planning: 1, discipline: 1 } },
    { text: 'أعمل بسرعة لإنجاز المهام', weights: { decisiveness: 2, persistence: 1, adaptability: 1 } },
    { text: 'أطلب مساعدة الفريق', weights: { agreeableness: 2, communication: 1, empathy: 1 } },
    { text: 'أقسم المهام لأجزاء صغيرة', weights: { methodical: 2, organization: 1, analytical: 1 } },
  ]},
  { text: 'أتعامل مع التغييرات المفاجئة بمرونة', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'نعم، هذا يصفني', weights: { adaptability: 2, openness: 1, stress: 1 } },
    { text: 'لا، أفضّل الاستقرار', weights: { conscientiousness: 2, organization: 1, methodical: 1 } },
    { text: 'أحتاج وقتاً للتأقلم', weights: { patience: 2, analytical: 1, independence: 1 } },
    { text: 'حسب نوع التغيير', weights: { critical: 2, decisiveness: 1, adaptability: 1 } },
  ]},
  { text: 'عند اتخاذ قرار مهم، ماذا تفعل؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أعتمد على المنطق والبيانات', weights: { logical: 2, analytical: 1, critical: 1 } },
    { text: 'أعتمد على الخبرة والحدس', weights: { decisiveness: 2, independence: 1, persistence: 1 } },
    { text: 'أشاور الآخرين وأجمع آراء', weights: { agreeableness: 2, communication: 1, empathy: 1 } },
    { text: 'أدمج بين الطرق المختلفة', weights: { adaptability: 2, methodical: 1, planning: 1 } },
  ]},
  { text: 'لم أكذب في حياتي قط', type: 'trap', category: 'personality', difficulty: 1, options: [
    { text: 'صح', weights: { credibility: -3 } },
    { text: 'غير صحيح', weights: {} },
  ]},
  { text: 'أكمل جميع مهامي دائماً في الموعد تماماً', type: 'trap', category: 'personality', difficulty: 1, options: [
    { text: 'دائماً', weights: { credibility: -2 } },
    { text: 'غالباً', weights: { conscientiousness: 1 } },
    { text: 'أحياناً', weights: {} },
    { text: 'نادراً', weights: {} },
  ]},

  // ═══════════════════════════════════════
  // Cognitive (3) — Situational Judgment Test
  // ═══════════════════════════════════════
  { text: 'زميلك لا يلتزم بالمواعيد ويؤثر على عملك، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'أتحدث معه مباشرة', weights: { communication: 2, decisiveness: 1, empathy: 1 } },
    { text: 'أخبر المدير بالمشكلة', weights: { compliance: 2, integrity: 1, communication: 1 } },
    { text: 'أساعده في تنظيم وقته', weights: { empathy: 2, coordination: 1, patience: 1 } },
    { text: 'أكمل العمل وأوثّق التأخير', weights: { discipline: 2, detail: 1, independence: 1 } },
  ]},
  { text: 'موعد التسليم قريب والبيانات غير كاملة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أسلّم ما توفر وأوضح النقص', weights: { integrity: 2, communication: 1, accuracy: 1 } },
    { text: 'أطلب تمديد الموعد', weights: { negotiation: 2, planning: 1, communication: 1 } },
    { text: 'أعمل بقدر الإمكان بالمتاح', weights: { persistence: 2, adaptability: 1, decisiveness: 1 } },
    { text: 'أطلب مساعدة الفريق', weights: { coordination: 2, communication: 1, leadership: 1 } },
  ]},
  { text: 'رأيت زميلاً يخرج بيانات حساسة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أبلغ المسؤول مباشرة', weights: { integrity: 2, compliance: 1, vigilance: 1 } },
    { text: 'أتحدث معه أولاً ثم أقرر', weights: { communication: 2, empathy: 1, critical: 1 } },
    { text: 'أراقب لجمع معلومات', weights: { investigation: 2, vigilance: 1, patience: 1 } },
    { text: 'لا أتدخل، ليس من اختصاصي', weights: { independence: 1, compliance: 1, discipline: 1 } },
  ]},
];
