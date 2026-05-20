// Auto-generated assessment questions
export interface QuestionOption { text: string; weights: Record<string, number> }
export interface QuestionDef { text: string; type: string; category: string; difficulty: number; options: QuestionOption[] }

export const QUESTIONS: QuestionDef[] = [
  // ═══════════════════════════════════════
  // Interest (10 questions) - RIASEC based
  // ═══════════════════════════════════════
  { text: 'أي مما يلي يثير اهتمامك أكثر؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'كتابة أكواد وتطوير برامج', weights: { logical: 2, independent: 1, persistence: 1 } },
    { text: 'إدارة الشبكات والخوادم', weights: { technical: 2, organization: 1, detail: 1 } },
    { text: 'تحليل البيانات واستخراج الأنماط', weights: { analytical: 2, mathematical: 1, curiosity: 1 } },
    { text: 'التواصل مع المستخدمين ومساعدتهم', weights: { service_oriented: 2, communication: 1, empathy: 1 } },
  ]},
  { text: 'لو خيّروك بين مهمتين، أيهما تختار؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'تأمين شبكة ضد الاختراق', weights: { vigilance: 2, critical: 1, detail: 1 } },
    { text: 'تصميم واجهة تطبيق سهلة الاستخدام', weights: { creativity: 2, empathy: 1, service_oriented: 1 } },
    { text: 'إدارة فريق لتنفيذ مشروع تقني', weights: { leadership: 2, coordination: 1, planning: 1 } },
    { text: 'اختبار برنامج والتأكد من خلوه من الأخطاء', weights: { detail: 2, methodical: 1, critical: 1 } },
  ]},
  { text: 'ما الذي يسبب لك أكبر إحساس بالإنجاز؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'حل مشكلة تقنية معقدة بعد جهد طويل', weights: { troubleshooting: 2, persistence: 1, analytical: 1 } },
    { text: 'تقديم عرض ناجح أمام فريق العمل', weights: { extraversion: 2, communication: 1, leadership: 1 } },
    { text: 'اكتشاف نمط مخفي في بيانات ضخمة', weights: { curiosity: 2, analytical: 1, mathematical: 1 } },
    { text: 'مساعدة شخص في حل مشكلته التقنية', weights: { service_oriented: 2, empathy: 1, communication: 1 } },
  ]},
  { text: 'أي بيئة عمل تفضلها؟', type: 'forced_choice', category: 'interest', difficulty: 1, options: [
    { text: 'مكان هادئ للتركيز العميق', weights: { independence: 2, methodical: 1, logical: 1 } },
    { text: 'فريق تعاوني نشط', weights: { extraversion: 2, communication: 1, agreeableness: 1 } },
    { text: 'بيئة ديناميكية متغيرة', weights: { adaptability: 2, creativity: 1, openness: 1 } },
    { text: 'بيئة منظمة بمعايير واضحة', weights: { organization: 2, discipline: 1, compliance: 1 } },
  ]},
  { text: 'في وقت فراغك، ماذا تفضل أن تتعلم؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'لغة برمجة أو إطار عمل جديد', weights: { technical: 2, curiosity: 1, logical: 1 } },
    { text: 'مهارات التصميم والإبداع', weights: { creativity: 2, openness: 1, empathy: 1 } },
    { text: 'مفاهيم الأمن السيبراني', weights: { vigilance: 2, critical: 1, detail: 1 } },
    { text: 'مهارات الإدارة والقيادة', weights: { leadership: 2, planning: 1, communication: 1 } },
  ]},
  { text: 'أي تحدٍ تستمتع به أكثر؟', type: 'forced_choice', category: 'interest', difficulty: 3, options: [
    { text: 'بناء نظام من الصفر', weights: { technical: 2, independence: 2, creativity: 1 } },
    { text: 'تحسين أداء نظام موجود', weights: { analytical: 2, methodical: 2, detail: 1 } },
    { text: 'حماية نظام من التهديدات', weights: { vigilance: 2, critical: 2, compliance: 1 } },
    { text: 'شرح نظام معقد ببساطة', weights: { communication: 2, empathy: 1, service_oriented: 1 } },
  ]},
  { text: 'لو استثمرت وقتك في مشروع جانبي، ما نوعه؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'أداة أو تطبيق مفيد', weights: { technical: 2, creativity: 1, persistence: 1 } },
    { text: 'مدونة أو محتوى تعليمي', weights: { communication: 2, empathy: 1, creativity: 1 } },
    { text: 'تحليل بيانات واستخراج رؤى', weights: { analytical: 2, curiosity: 1, mathematical: 1 } },
    { text: 'مبادرة اجتماعية أو تطوعية', weights: { service_oriented: 2, empathy: 2, leadership: 1 } },
  ]},
  { text: 'أي مهنة من السابقة تشد انتباهك؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'المالية والاستثمار', weights: { analytical: 2, mathematical: 1, logical: 1 } },
    { text: 'التسويق والإعلان', weights: { creativity: 2, extraversion: 1, communication: 1 } },
    { text: 'القانون والاستشارات', weights: { critical: 2, investigation: 1, compliance: 1 } },
    { text: 'الهندسة والتصنيع', weights: { technical: 2, analytical: 1, troubleshooting: 1 } },
  ]},
  { text: 'في اجتماع العمل، أي دور تفضله؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'المحرك الذي يطرح الأفكار', weights: { creativity: 2, extraversion: 1, leadership: 1 } },
    { text: 'المنظم الذي يسجل الملاحظات', weights: { organization: 2, detail: 1, methodical: 1 } },
    { text: 'المحلل الذي يسأل ويبحث', weights: { critical: 2, curiosity: 1, analytical: 1 } },
    { text: 'الموحد الذي يسعى للاتفاق', weights: { empathy: 2, communication: 1, agreeableness: 1 } },
  ]},
  { text: 'أي نوع من الأهداف تحب تحقيقها؟', type: 'forced_choice', category: 'interest', difficulty: 2, options: [
    { text: 'أهداف تقنية أو بنائية ملموسة', weights: { technical: 2, persistence: 1, detail: 1 } },
    { text: 'أهداف إدارية أو تنظيمية', weights: { organization: 2, planning: 1, coordination: 1 } },
    { text: 'أهداف تعليمية أو معرفية', weights: { curiosity: 2, analytical: 1, openness: 1 } },
    { text: 'أهداف اجتماعية أو إنسانية', weights: { service_oriented: 2, empathy: 1, communication: 1 } },
  ]},

  // ═══════════════════════════════════════
  // Personality (12 questions) - Big Five / OCEAN
  // ═══════════════════════════════════════
  { text: 'عندما تواجه مشكلة تقنية معقدة، ماذا تفعل أولاً؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أبحث عن حلول إبداعية وغير تقليدية', weights: { creativity: 2, openness: 1, curiosity: 1 } },
    { text: 'أتبع خطوات منهجية لتحديد السبب', weights: { methodical: 2, logical: 1, critical: 1 } },
    { text: 'أسأل الزملاء ونبحث معاً', weights: { agreeableness: 2, communication: 1, teamwork: 1 } },
    { text: 'أقرأ الوثائق وأبحث في المصادر', weights: { independence: 2, curiosity: 1, research: 1 } },
  ]},
  { text: 'أي وصف أقرب إليك؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أحب التخطيط والتنظيم مسبقاً', weights: { conscientiousness: 2, organization: 1, planning: 1 } },
    { text: 'أفضل المرونة والتكيف مع المواقف', weights: { adaptability: 2, openness: 1, flexibility: 1 } },
    { text: 'أمزج بين الاثنين حسب الموقف', weights: { methodical: 1, flexibility: 1, planning: 1 } },
    { text: 'لا أدقق في ذلك، أركز على النتائج', weights: { decisiveness: 2, pragmatic: 1, focus: 1 } },
  ]},
  { text: 'كيف تتعامل مع ضغط العمل؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أحافظ على هدوئي وأرتب الأولويات', weights: { stress: 2, planning: 1, discipline: 1 } },
    { text: 'أعمل بسرعة لإنجاز المهام', weights: { decisiveness: 2, speed: 1, efficiency: 1 } },
    { text: 'أطلب المساعدة من الفريق', weights: { agreeableness: 2, communication: 1, teamwork: 1 } },
    { text: 'أقسم المهام إلى أجزاء صغيرة', weights: { methodical: 2, organization: 1, analytical: 1 } },
  ]},
  { text: 'عند العمل في مشروع جماعي، ما دورك المعتاد؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'القائد الذي ينسق ويوزع المهام', weights: { leadership: 2, extraversion: 1, communication: 1 } },
    { text: 'المنفذ الذي يركز على التفاصيل', weights: { conscientiousness: 2, detail: 1, persistence: 1 } },
    { text: 'المبدع الذي يقترح أفكاراً جديدة', weights: { creativity: 2, openness: 1, innovation: 1 } },
    { text: 'المساعد الذي يدعم الجميع', weights: { agreeableness: 2, empathy: 1, service_oriented: 1 } },
  ]},
  { text: 'كيف تتعامل مع مهمة روتينية متكررة؟', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'أؤديها بانتظام ودون تأخير', weights: { conscientiousness: 2, discipline: 1, persistence: 1 } },
    { text: 'أحاول أتمتتها لتوفير الوقت', weights: { creativity: 2, technical: 1, efficiency: 1 } },
    { text: 'أجد صعوبة في الاستمرار بها', weights: { openness: 2, curiosity: 1, novelty_seeking: 1 } },
    { text: 'أبحث عن طريقة لتحسينها', weights: { analytical: 2, innovation: 1, improvement: 1 } },
  ]},
  { text: 'هل تفضل أن يكون كل شيء منظماً ومخططاً؟', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نعم، التنظيم يساعدني على الإنتاجية', weights: { conscientiousness: 2, organization: 1, discipline: 1 } },
    { text: 'أفضل العفوية والمرونة', weights: { adaptability: 2, openness: 1, flexibility: 1 } },
    { text: 'حسب الموقف، أحياناً أنظم وأحياناً أترك الأمور', weights: { methodical: 1, flexibility: 1, situational: 1 } },
    { text: 'لا أدقق في ذلك، أركز على العمل', weights: { pragmatic: 2, decisiveness: 1, focus: 1 } },
  ]},
  { text: 'مكتبي ومجلداتي دائماً مرتبة ومنظمة', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نعم، هذا يصفني بدقة', weights: { conscientiousness: 2, organization: 2, discipline: 1 } },
    { text: 'ليس بالضرورة، أعيش الفوضى الإبداعية', weights: { creativity: 2, openness: 1, flexibility: 1 } },
    { text: 'نظري، لكن عملياً قد يحدث العكس', weights: { honest: 2, self_awareness: 1, realistic: 1 } },
    { text: 'أقصد التنظيم، لكنني مشغول دائماً', weights: { pragmatic: 1, prioritization: 1, busy: 1 } },
  ]},
  { text: 'ماذا تفعل عندما تكتشف خطأ في عملك السابق؟', type: 'forced_choice', category: 'personality', difficulty: 3, options: [
    { text: 'أصلحه فوراً حتى لو كان بسيطاً', weights: { conscientiousness: 2, discipline: 1, integrity: 1 } },
    { text: 'أقيّم أهميته ثم أقرر', weights: { analytical: 2, critical: 1, prioritization: 1 } },
    { text: 'أوثقه وأضيفه لقائمة المهام', weights: { organization: 2, planning: 1, methodical: 1 } },
    { text: 'أخبر المسؤول وأطلب التوجيه', weights: { communication: 2, honesty: 1, collaboration: 1 } },
  ]},
  { text: 'كيف تتفاعل مع النقد البناء؟', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'أقبله بامتنان وأعمل على التحسين', weights: { openness: 2, growth: 1, humility: 1 } },
    { text: 'أفكر فيه بعمق قبل القرار', weights: { analytical: 2, critical: 1, reflection: 1 } },
    { text: 'أشعر بالإحباط قليلاً لكن أتجاوزه', weights: { emotional: 2, resilience: 1, self_awareness: 1 } },
    { text: 'أشرح وجهة نظري ونناقش', weights: { communication: 2, confidence: 1, assertiveness: 1 } },
  ]},
  { text: 'في فرص الترفيه، أي نشاط تفضله؟', type: 'forced_choice', category: 'personality', difficulty: 1, options: [
    { text: 'نشاط اجتماعي مع الأصدقاء', weights: { extraversion: 2, communication: 1, sociability: 1 } },
    { text: 'نشاط فردي هادئ مثل القراءة', weights: { independence: 2, introspection: 1, curiosity: 1 } },
    { text: 'نشاط إبداعي مثل الرسم أو الكتابة', weights: { creativity: 2, openness: 1, self_expression: 1 } },
    { text: 'نشاط بدني مثل الرياضة', weights: { energy: 2, activity: 1, stress: 1 } },
  ]},
  { text: 'عند اتخاذ قرار مهم، ماذا تفعل؟', type: 'forced_choice', category: 'personality', difficulty: 3, options: [
    { text: 'أستخدم المنطق والبيانات', weights: { logical: 2, analytical: 1, critical: 1 } },
    { text: 'أعتمد على الحدس والشعور', weights: { intuition: 2, emotional: 1, creativity: 1 } },
    { text: 'أشاور الآخرين وأجمع آراء', weights: { agreeableness: 2, communication: 1, collaboration: 1 } },
    { text: 'أخلط بين المنهجيات المختلفة', weights: { methodical: 1, flexible: 1, balanced: 1 } },
  ]},
  { text: 'أنتظر أن ينتهي الآخرون قبل أن أبدأ', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'نعم، أراقب أولاً ثم أتصرف', weights: { observation: 2, patience: 1, analysis: 1 } },
    { text: 'لا، أبدأ مباشرة دون انتظار', weights: { decisiveness: 2, action: 1, confidence: 1 } },
    { text: 'حسب الموقف', weights: { situational: 2, flexible: 1, adaptability: 1 } },
    { text: 'أعمل في توازن مع الفريق', weights: { collaboration: 2, teamwork: 1, coordination: 1 } },
  ]},
  { text: 'أتعامل مع التغييرات المفاجئة بمرونة', type: 'forced_choice', category: 'personality', difficulty: 2, options: [
    { text: 'نعم، هذا يصفني بدقة', weights: { adaptability: 2, flexibility: 1, resilience: 1 } },
    { text: 'لا، أحب الاستقرار والروتين', weights: { conscientiousness: 2, organization: 1, stability: 1 } },
    { text: 'أحتاج وقتاً للتأقلم', weights: { patience: 2, observation: 1, adjustment: 1 } },
    { text: 'حسب نوع التغيير', weights: { situational: 2, analytical: 1, context: 1 } },
  ]},

  // ═══════════════════════════════════════
  // Cognitive (10 questions) - reasoning scenarios
  // ═══════════════════════════════════════
  { text: 'مديرك يطلب منك تقديم ثلاثة حلول لمشكلة معقدة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أبدأ بتحليل المشكلة وفهم أسبابها', weights: { analytical: 2, logical: 1, critical: 1 } },
    { text: 'أبحث عن حلول جاهزة وحاول تكييفها', weights: { research: 2, pragmatism: 1, efficiency: 1 } },
    { text: 'أستشير مع الزملاء وجمع الأفكار', weights: { communication: 2, collaboration: 1, teamwork: 1 } },
    { text: 'أقترح حلول سريعة لإنجاز المهمة', weights: { decisiveness: 2, speed: 1, action: 1 } },
  ]},
  { text: 'اكتشفت خطأ في حسابات تقرير مالي قبل إرساله، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أصلح الخطأ وأراجع كامل التقرير', weights: { accuracy: 2, detail: 1, critical: 1 } },
    { text: 'أخبر مديري بالخطأ وأطلب التوجيه', weights: { honesty: 2, communication: 1, integrity: 1 } },
    { text: 'أفحص إذا كان الخطأ يؤثر على النتائج', weights: { analytical: 2, critical: 1, pragmatic: 1 } },
    { text: 'أبحث عن سبب الخطأ لتجنب تكراره', weights: { investigation: 2, methodical: 1, learning: 1 } },
  ]},
  { text: 'زميلك لا يلتزم بالمواعيد النهائية، مما يؤثر على عملك، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'أتحدث معه مباشرة وأوضح التأثير', weights: { communication: 2, assertiveness: 1, honesty: 1 } },
    { text: 'أخبر المدير بالمشكلة', weights: { honesty: 2, reporting: 1, compliance: 1 } },
    { text: 'أساعده لتنظيم وقته وأتمة المهام', weights: { teamwork: 2, helpfulness: 1, leadership: 1 } },
    { text: 'أكمل العمل بنفسي وأسجل الأمر', weights: { independence: 2, discipline: 1, documentation: 1 } },
  ]},
  { text: 'عميل يرفض الدفع بسبب خطأ في الفاتورة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'أتحقق من الفاتورة وأصحح الخطأ فوراً', weights: { accuracy: 2, service_oriented: 1, detail: 1 } },
    { text: 'أشرح للعميل سبب الخطأ وأعتذر', weights: { communication: 2, empathy: 1, honesty: 1 } },
    { text: 'أرفع الأمر للإدارة للتصرف', weights: { compliance: 2, protocol: 1, escalation: 1 } },
    { text: 'أتحقق من جميع الفواتير السابقة', weights: { investigation: 2, thorough: 1, detail: 1 } },
  ]},
  { text: 'يحتاج المشروع إلى موظف إضافي بسعر أعلى، ماذا تقترح؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أحلل تكلفة وفائدة الموظف الإضافي', weights: { analytical: 2, financial: 1, planning: 1 } },
    { text: 'أبحث عن بدائل أقل تكلفة', weights: { research: 2, efficiency: 1, cost_conscious: 1 } },
    { text: 'أقترح توزيع العمل على الفريق الحالي', weights: { collaboration: 2, teamwork: 1, coordination: 1 } },
    { text: 'أرفع التوصية للإدارة للقرار', weights: { communication: 2, reporting: 1, escalation: 1 } },
  ]},
  { text: 'رأيت زميلاً يخرج بيانات حساسة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أبلغ المسؤول مباشرة', weights: { integrity: 2, compliance: 1, vigilance: 1 } },
    { text: 'أتحدث معه أولاً ثم أقرر', weights: { communication: 2, diplomacy: 1, judgment: 1 } },
    { text: 'أواصل المراقبة لجمع أدلة', weights: { investigation: 2, thorough: 1, patience: 1 } },
    { text: 'أتجاهلها، لست مسؤولاً', weights: { avoidance: 2, passive: 1, discretion: 1 } },
  ]},
  { text: 'السيرفر توقف فجأة، والمواعيد النهائية قريبة، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 3, options: [
    { text: 'أشخّص المشكلة وأبحث عن حل فوري', weights: { troubleshooting: 2, critical: 1, stress: 1 } },
    { text: 'أعلم الفريق وأبحث عن حلول بديلة', weights: { communication: 2, crisis_management: 1, leadership: 1 } },
    { text: 'أطلب من الإدارة تمديد الموعد', weights: { negotiation: 2, diplomacy: 1, communication: 1 } },
    { text: 'أبحث عن سبب المشكلة لأمنع تكرارها', weights: { analytical: 2, investigation: 1, methodical: 1 } },
  ]},
  { text: 'قواعد الشركة تتعارض مع احتياجات مشروعك، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'ألتزم بالقواعد وأبحث عن طرق بديلة', weights: { compliance: 2, adaptability: 1, discipline: 1 } },
    { text: 'أطلب استثناء موقت من الإدارة', weights: { negotiation: 2, communication: 1, pragmatism: 1 } },
    { text: 'أقترح تعديل القواعد إذا كانت غير منطقية', weights: { innovation: 2, leadership: 1, improvement: 1 } },
    { text: 'أتجاهل القواعد لإنجاز المشروع', weights: { pragmatism: 2, results_oriented: 1, risk_taking: 1 } },
  ]},
  { text: 'مديرك يوكل إليك مهمة تتجاوز خبرتك، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'أعترف بذلك وأطلب التدريب', weights: { honesty: 2, learning: 1, growth: 1 } },
    { text: 'أقبل التحدي وأبحث عن التعلم الذاتي', weights: { adaptability: 2, curiosity: 1, self_confidence: 1 } },
    { text: 'أستشير زملاء ذوي الخبرة', weights: { collaboration: 2, teamwork: 1, communication: 1 } },
    { text: 'أطلب توضيح التوقعات والموارد المتاحة', weights: { communication: 2, planning: 1, clarity: 1 } },
  ]},
  { text: 'عميل يطلب خدمة خارج نطاق العقد، ماذا تفعل؟', type: 'scenario', category: 'cognitive', difficulty: 2, options: [
    { text: 'أوضح له نطاق العقد وأقترح إضافة', weights: { communication: 2, compliance: 1, sales: 1 } },
    { text: 'أخدمه لرضا العملاء', weights: { service_oriented: 2, flexibility: 1, customer_focus: 1 } },
    { text: 'أرفع الأمر للإدارة للقرار', weights: { protocol: 2, escalation: 1, compliance: 1 } },
    { text: 'أبحث عن حل وسط يحقق مصلحة الجميع', weights: { negotiation: 2, pragmatism: 1, diplomacy: 1 } },
  ]},

  // ═══════════════════════════════════════
  // Situational (12 questions) - workplace scenarios
  // ═══════════════════════════════════════
  { text: 'تحتاج لتسليم تقرير في وقت محدد، لكن البيانات غير كاملة، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أستخدم البيانات المتاحة وأوضح النقص', weights: { honesty: 2, communication: 1, transparency: 1 } },
    { text: 'أطلب تمديد الموعد النهائي', weights: { negotiation: 2, planning: 1, diplomacy: 1 } },
    { text: 'أعمل قدر المستطاع مع البيانات المتاحة', weights: { pragmatic: 2, effort: 1, dedication: 1 } },
    { text: 'أطلب مساعدة فريق العمل لإكمال البيانات', weights: { teamwork: 2, collaboration: 1, leadership: 1 } },
  ]},
  { text: 'هناك نقاش ساخن في الاجتماع، وأنت غير مقتنع بالرأي الغالب، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أعبر عن رأي بهدوء وأقدم الأدلة', weights: { assertiveness: 2, communication: 1, confidence: 1 } },
    { text: 'أستمع للآراء الأخرى وأفكر بهدوء', weights: { openness: 2, listening: 1, patience: 1 } },
    { text: 'أبحث عن نقطة التقاء وأبني عليها', weights: { diplomacy: 2, negotiation: 1, collaboration: 1 } },
    { text: 'أقبل القرار وركز على التنفيذ', weights: { compliance: 2, teamwork: 1, pragmatism: 1 } },
  ]},
  { text: 'زميلك يساء معاملة زملاء آخرين، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أتحدث معه مباشرة وأطلب تغيير السلوك', weights: { assertiveness: 2, communication: 1, leadership: 1 } },
    { text: 'أبلغ المسؤول بالمشكلة', weights: { honesty: 2, reporting: 1, compliance: 1 } },
    { text: 'أحاول التدخل وتخفيف حدة التوتر', weights: { diplomacy: 2, mediation: 1, empathy: 1 } },
    { text: 'أتجنب التدخل، ليست مسؤوليتي', weights: { avoidance: 2, discretion: 1, neutrality: 1 } },
  ]},
  { text: 'المدير يطلب إكمال مهمة طارئة في نهاية الدوام، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أبقى وأكملها وإن كانت متأخرة', weights: { dedication: 2, discipline: 1, reliability: 1 } },
    { text: 'أحدد الأولويات وأحاول التنسيق', weights: { prioritization: 2, planning: 1, communication: 1 } },
    { text: 'أطلب تمديد للموعد النهائي', weights: { negotiation: 2, communication: 1, pragmatism: 1 } },
    { text: 'أبحث عن فريق يمكنه المساعدة', weights: { collaboration: 2, teamwork: 1, delegation: 1 } },
  ]},
  { text: 'اكتشفت أن زميلك يتقاضى أكثر منك رغم نفس الدور، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أبقى هادئاً وأركز على أدائي', weights: { focus: 2, discipline: 1, detachment: 1 } },
    { text: 'أتحدث مع مديري عن الوضع', weights: { communication: 2, honesty: 1, assertiveness: 1 } },
    { text: 'أبحث عن فرص للتحسين والترقية', weights: { growth: 2, ambition: 1, self_improvement: 1 } },
    { text: 'أطلب من زميلي نصيحة حول راتبه', weights: { communication: 2, collaboration: 1, curiosity: 1 } },
  ]},
  { text: 'الشركة تريد تقليص عدد الموظفين، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أركز على أدائي وإثبات قيمتي', weights: { excellence: 2, dedication: 1, ambition: 1 } },
    { text: 'أبحث عن فرص أخرى خارج الشركة', weights: { pragmatism: 2, planning: 1, security: 1 } },
    { text: 'أتحدث مع مديري عن دوري ومساهماتي', weights: { communication: 2, assertiveness: 1, negotiation: 1 } },
    { text: 'أتحضر لأي احتمال بتطوير مهاراتي', weights: { preparation: 2, growth: 1, learning: 1 } },
  ]},
  { text: 'العميل يقدم شكوى حول خدمة تلقيتها، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أعتذر واستفهم المشكلة', weights: { service_oriented: 2, empathy: 1, communication: 1 } },
    { text: 'أفحص السجلات وأتأكد من الحقائق', weights: { investigation: 2, detail: 1, critical: 1 } },
    { text: 'أرفع الأمر للمسؤول للتصرف', weights: { compliance: 2, protocol: 1, escalation: 1 } },
    { text: 'أقدم حلاً فوريًا للمشكلة', weights: { decisiveness: 2, action: 1, efficiency: 1 } },
  ]},
  { text: 'مديرك يريد إنشاء سياسة جديدة تعارض آراء الفريق، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أعبر عن مخاوفي وأقدم بدائل', weights: { communication: 2, critical: 1, collaboration: 1 } },
    { text: 'أقبل السياسة وأركّز على التنفيذ', weights: { compliance: 2, teamwork: 1, discipline: 1 } },
    { text: 'أحاول فهم الأسباب وراء السياسة', weights: { openness: 2, listening: 1, learning: 1 } },
    { text: 'أشجع الفريق على تقديم ملاحظاتهم', weights: { leadership: 2, facilitation: 1, diplomacy: 1 } },
  ]},
  { text: 'العمل يتطلب تدريبًا إضافيًا خارج أوقات الدوام، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أقبل التدريب بكل سرور', weights: { growth: 2, learning: 1, ambition: 1 } },
    { text: 'أبحث عن بدائل تدريب أقل عبئًا', weights: { planning: 2, pragmatism: 1, work_life_balance: 1 } },
    { text: 'أطلب تعويضًا أو مكافأة إضافية', weights: { negotiation: 2, assertiveness: 1, fairness: 1 } },
    { text: 'أضمن عمل أساسي أولاً ثم أقبل التدريب', weights: { prioritization: 2, organization: 1, balance: 1 } },
  ]},
  { text: 'زميلك يطلب المساعدة في مهمة ليست مسؤوليته، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أساعده بناءً على قدرتي', weights: { helpfulness: 2, teamwork: 1, generosity: 1 } },
    { text: 'أرفض بلطف وأوضح عبء عملي', weights: { assertiveness: 2, boundaries: 1, focus: 1 } },
    { text: 'أوجهه للشخص المسؤول المناسب', weights: { direction: 2, helpfulness: 1, protocol: 1 } },
    { text: 'أحاول المساعدة لكن بوضع حدود', weights: { balance: 2, diplomacy: 1, boundaries: 1 } },
  ]},
  { text: 'الشركة تنوي تغيير نظام العمل من بعيد، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 3, options: [
    { text: 'أدرس النظام الجديد وأكيف نفسي', weights: { adaptability: 2, learning: 1, openness: 1 } },
    { text: 'أعبر عن مخاوفي وأقترح تحسينات', weights: { communication: 2, critical: 1, innovation: 1 } },
    { text: 'أقبل التغيير وأحاول الاستفادة منه', weights: { optimism: 2, growth: 1, resilience: 1 } },
    { text: 'أبحث عن طرق للتأقلم السريع', weights: { pragmatism: 2, efficiency: 1, action: 1 } },
  ]},
  { text: 'اكتشفت فرصة لتحسين عملية تدريجية، ماذا تفعل؟', type: 'scenario', category: 'situational', difficulty: 2, options: [
    { text: 'أقترح التحسين فوراً للإدارة', weights: { innovation: 2, initiative: 1, communication: 1 } },
    { text: 'أختبر الفكرة أولاً ثم أقترحها', weights: { analytical: 2, methodical: 1, testing: 1 } },
    { text: 'أدرس تأثيرها قبل تقديمها', weights: { critical: 2, planning: 1, strategic: 1 } },
    { text: 'أشجع الفريق على تقديم اقتراحات مشتركة', weights: { collaboration: 2, teamwork: 1, leadership: 1 } },
  ]},

  // ═══════════════════════════════════════
  // Credibility (6 questions) - lie scale + social desirability
  // ═══════════════════════════════════════
  { text: 'لم أكذب في حياتي قط', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'صح', weights: { credibility_issue: 3 } },
    { text: 'غير صحيح', weights: { credibility_okay: 2 } },
  ]},
  { text: 'أكمل جميع مهامي دائماً في الموعد المحدد تماماً', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'دائماً', weights: { credibility_issue: 3 } },
    { text: 'غالباً', weights: { credibility_okay: 1 } },
    { text: 'أحياناً', weights: { credibility_okay: 2 } },
    { text: 'نادراً', weights: { credibility_okay: 2 } },
  ]},
  { text: 'أستمتع بكل مهام العمل بدون استثناء', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'نعم تماماً', weights: { credibility_issue: 3 } },
    { text: 'غالباً', weights: { credibility_okay: 1 } },
    { text: 'ليس دائماً', weights: { credibility_okay: 2 } },
    { text: 'بعض المهام مملة', weights: { credibility_okay: 2 } },
  ]},
  { text: 'لم أتأخر عن العمل قط', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'صح', weights: { credibility_issue: 3 } },
    { text: 'غير صحيح', weights: { credibility_okay: 2 } },
  ]},
  { text: 'أحب التعامل مع الناس دائماً', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'نعم دائماً', weights: { credibility_issue: 2, extraversion: 1 } },
    { text: 'غالباً', weights: { credibility_okay: 1, extraversion: 1 } },
    { text: 'أحياناً أفضّل العمل الفردي', weights: { credibility_okay: 2, independence: 1 } },
    { text: 'أفضّل العمل بمفردي', weights: { credibility_okay: 1, independence: 2 } },
  ]},
  { text: 'لم أشعر بالإحباط في عملي قط', type: 'trap', category: 'credibility', difficulty: 1, options: [
    { text: 'صح', weights: { credibility_issue: 3 } },
    { text: 'غير صحيح', weights: { credibility_okay: 2 } },
  ]},
];
