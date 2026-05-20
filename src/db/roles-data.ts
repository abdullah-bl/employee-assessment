// Auto-generated role definitions across 12 career families

export interface RoleDef {
  name: string;
  nameAr: string;
  description: string;
  category: string;
  requiredTraits: Record<string, number>;
}

export const ROLES: RoleDef[] = [
  // ═══════════════════════════════════════
  // تقنية المعلومات والاتصالات
  // ═══════════════════════════════════════
  { name: 'Software Developer', nameAr: 'مطور برمجيات', description: 'تصميم وتطوير البرمجيات والتطبيقات', category: 'it', requiredTraits: { logical: 0.9, persistence: 0.8, independence: 0.7, creativity: 0.7, analytical: 0.8 } },
  { name: 'Cybersecurity Analyst', nameAr: 'محلل أمن سيبراني', description: 'حماية الأنظمة والشبكات من التهديدات', category: 'it', requiredTraits: { vigilance: 0.9, stress: 0.8, detail: 0.9, compliance: 0.8, critical: 0.8 } },
  { name: 'Network Engineer', nameAr: 'مهندس شبكات', description: 'تصميم وإدارة البنية التحتية للشبكات', category: 'it', requiredTraits: { troubleshooting: 0.9, organization: 0.7, technical: 0.9, persistence: 0.7, detail: 0.8 } },
  { name: 'Data Analyst', nameAr: 'محلل بيانات', description: 'تحليل البيانات واستخراج الرؤى والتوصيات', category: 'it', requiredTraits: { analytical: 0.9, mathematical: 0.8, curiosity: 0.7, logical: 0.8, methodical: 0.8 } },
  { name: 'IT Project Manager', nameAr: 'مدير مشاريع تقنية', description: 'إدارة وتنسيق المشاريع التقنية', category: 'it', requiredTraits: { planning: 0.9, leadership: 0.8, communication: 0.8, coordination: 0.9, decisiveness: 0.7 } },
  { name: 'Technical Support', nameAr: 'دعم فني', description: 'مساعدة المستخدمين في حل المشكلات التقنية', category: 'it', requiredTraits: { patience: 0.9, service_oriented: 0.9, troubleshooting: 0.7, communication: 0.8, empathy: 0.7 } },
  { name: 'QA Engineer', nameAr: 'مهندس ضمان جودة', description: 'اختبار البرمجيات والتأكد من جودتها', category: 'it', requiredTraits: { detail: 0.9, methodical: 0.9, critical: 0.8, persistence: 0.8, discipline: 0.7 } },
  { name: 'UI/UX Designer', nameAr: 'مصمم واجهات', description: 'تصميم تجارب المستخدم والواجهات الرقمية', category: 'it', requiredTraits: { creativity: 0.9, empathy: 0.8, openness: 0.8, adaptability: 0.7, service_oriented: 0.7 } },
  { name: 'Systems Admin', nameAr: 'مدير أنظمة', description: 'إدارة وصيانة الخوادم والأنظمة', category: 'it', requiredTraits: { troubleshooting: 0.8, organization: 0.8, technical: 0.9, vigilance: 0.7, persistence: 0.7 } },

  // ═══════════════════════════════════════
  // الإدارة والمكاتب
  // ═══════════════════════════════════════
  { name: 'General Manager', nameAr: 'مدير عام', description: 'قيادة المؤسسة ورسم الاستراتيجيات العامة', category: 'admin', requiredTraits: { leadership: 0.9, decisiveness: 0.9, communication: 0.8, planning: 0.9, analytical: 0.8 } },
  { name: 'Department Manager', nameAr: 'مدير إدارة', description: 'إدارة قسم أو إدارة within المؤسسة', category: 'admin', requiredTraits: { leadership: 0.8, organization: 0.8, planning: 0.8, communication: 0.8, coordination: 0.8 } },
  { name: 'Admin Supervisor', nameAr: 'مشرف إداري', description: 'الإشراف على العمليات الإدارية اليومية', category: 'admin', requiredTraits: { organization: 0.9, discipline: 0.8, coordination: 0.8, methodical: 0.7, detail: 0.7 } },
  { name: 'Executive Secretary', nameAr: 'سكرتير تنفيذي', description: 'إدارة جدول المدير والمراسلات', category: 'admin', requiredTraits: { organization: 0.9, detail: 0.9, communication: 0.8, time_management: 0.9, confidentiality: 0.9 } },
  { name: 'Office Coordinator', nameAr: 'منسق مكتب', description: 'تنسيق المهام المكتبية والجدولة', category: 'admin', requiredTraits: { multitasking: 0.9, organization: 0.8, communication: 0.8, service_oriented: 0.7, patience: 0.7 } },
  { name: 'Receptionist', nameAr: 'موظف استقبال', description: 'استقبال الزوار والرد على المكالمات', category: 'admin', requiredTraits: { service_oriented: 0.9, communication: 0.8, patience: 0.8, organization: 0.7, agreeableness: 0.8 } },
  { name: 'Customer Service', nameAr: 'موظف خدمة عملاء', description: 'التعامل مع استفسارات وشكاوى العملاء', category: 'admin', requiredTraits: { empathy: 0.9, patience: 0.9, communication: 0.9, service_oriented: 0.9, stress: 0.7 } },

  // ═══════════════════════════════════════
  // المالية والمحاسبة
  // ═══════════════════════════════════════
  { name: 'Accountant', nameAr: 'محاسب', description: 'تسجيل ومراجعة العمليات المالية', category: 'finance', requiredTraits: { accuracy: 0.9, mathematical: 0.8, detail: 0.9, discipline: 0.8, methodical: 0.8 } },
  { name: 'Financial Auditor', nameAr: 'مراجع مالي', description: 'فحص والتأكد من صحة السجلات المالية', category: 'finance', requiredTraits: { critical: 0.9, accuracy: 0.9, detail: 0.9, investigation: 0.8, integrity: 0.9 } },
  { name: 'Financial Analyst', nameAr: 'محلل مالي', description: 'تحليل الأداء المالي واتخاذ التوصيات', category: 'finance', requiredTraits: { analytical: 0.9, mathematical: 0.9, logical: 0.8, research: 0.7, critical: 0.8 } },
  { name: 'Cashier', nameAr: 'أمين صندوق', description: 'استلام وصرف النقدية وإعداد السجلات', category: 'finance', requiredTraits: { accuracy: 0.9, detail: 0.8, organization: 0.7, discipline: 0.9, mathematical: 0.7 } },
  { name: 'Cost Accountant', nameAr: 'محاسب تكاليف', description: 'تحليل وتحديد تكاليف الإنتاج والعمليات', category: 'finance', requiredTraits: { mathematical: 0.9, analytical: 0.8, detail: 0.9, methodical: 0.8, accuracy: 0.9 } },
  { name: 'Tax Specialist', nameAr: 'أخصائي ضرائب', description: 'إدارة الالتزامات الضريبية والامتثال', category: 'finance', requiredTraits: { accuracy: 0.9, mathematical: 0.8, compliance: 0.9, detail: 0.8, research: 0.7 } },
  { name: 'Finance Manager', nameAr: 'مدير مالي', description: 'إدارة الشؤون المالية والتخطيط المالي', category: 'finance', requiredTraits: { analytical: 0.9, leadership: 0.7, mathematical: 0.8, decisiveness: 0.8, planning: 0.8 } },

  // ═══════════════════════════════════════
  // الموارد البشرية
  // ═══════════════════════════════════════
  { name: 'HR Manager', nameAr: 'مدير موارد بشرية', description: 'إدارة شؤون الموظفين والسياسات', category: 'hr', requiredTraits: { leadership: 0.8, empathy: 0.8, communication: 0.9, planning: 0.8, negotiation: 0.7 } },
  { name: 'Recruitment Specialist', nameAr: 'أخصائي توظيف', description: 'استقطاب واختيار المرشحين للوظائف', category: 'hr', requiredTraits: { communication: 0.9, empathy: 0.7, organization: 0.8, persuasion: 0.7, critical: 0.7 } },
  { name: 'Training Specialist', nameAr: 'أخصائي تدريب', description: 'تصميم وتنفيذ برامج التدريب', category: 'hr', requiredTraits: { communication: 0.9, empathy: 0.8, creativity: 0.7, planning: 0.8, patience: 0.8 } },
  { name: 'Payroll Specialist', nameAr: 'أخصائي رواتب', description: 'احتساب وصرف رواتب الموظفين', category: 'hr', requiredTraits: { accuracy: 0.9, detail: 0.9, mathematical: 0.8, confidentiality: 0.9, discipline: 0.8 } },
  { name: 'Employee Relations', nameAr: 'مسؤول علاقات موظفين', description: 'التعامل مع شؤون ومشكلات الموظفين', category: 'hr', requiredTraits: { empathy: 0.9, communication: 0.9, negotiation: 0.8, patience: 0.8, integrity: 0.8 } },

  // ═══════════════════════════════════════
  // العقود والمشتريات
  // ═══════════════════════════════════════
  { name: 'Contracts Manager', nameAr: 'مدير عقود', description: 'إدارة وإبرام العقود والاتفاقيات', category: 'procurement', requiredTraits: { negotiation: 0.9, detail: 0.8, critical: 0.8, compliance: 0.8, leadership: 0.7 } },
  { name: 'Procurement Specialist', nameAr: 'أخصائي مشتريات', description: 'البحث والمفاضلة بين الموردين', category: 'procurement', requiredTraits: { negotiation: 0.8, research: 0.8, organization: 0.8, analytical: 0.7, detail: 0.8 } },
  { name: 'Tender Officer', nameAr: 'مسؤول مناقصات', description: 'إدارة عمليات المناقصات والمزايدات', category: 'procurement', requiredTraits: { detail: 0.9, compliance: 0.9, organization: 0.8, critical: 0.8, time_management: 0.8 } },
  { name: 'Contract Reviewer', nameAr: 'مراجع عقود', description: 'مراجعة وتدقيق بنود العقود', category: 'procurement', requiredTraits: { critical: 0.9, detail: 0.9, compliance: 0.8, investigation: 0.8, accuracy: 0.8 } },
  { name: 'Bidding Specialist', nameAr: 'أخصائي مزايدات', description: 'إعداد العطاءات والمشاركة في المزايدات', category: 'procurement', requiredTraits: { negotiation: 0.8, planning: 0.8, detail: 0.8, compliance: 0.7, decisiveness: 0.7 } },

  // ═══════════════════════════════════════
  // التسويق والمبيعات
  // ═══════════════════════════════════════
  { name: 'Marketing Manager', nameAr: 'مدير تسويق', description: 'قيادة استراتيجيات التسويق والترويج', category: 'marketing', requiredTraits: { creativity: 0.8, leadership: 0.8, analytical: 0.7, planning: 0.8, communication: 0.9 } },
  { name: 'Digital Marketing', nameAr: 'أخصائي تسويق رقمي', description: 'إدارة الحملات التسويقية الرقمية', category: 'marketing', requiredTraits: { creativity: 0.8, analytical: 0.8, adaptability: 0.8, curiosity: 0.7, technical: 0.7 } },
  { name: 'Sales Representative', nameAr: 'مندوب مبيعات', description: 'بيع المنتجات والخدمات للعملاء', category: 'marketing', requiredTraits: { persuasion: 0.9, communication: 0.9, persistence: 0.8, extraversion: 0.8, stress: 0.7 } },
  { name: 'Sales Manager', nameAr: 'مدير مبيعات', description: 'إدارة فريق المبيعات وتحقيق الأهداف', category: 'marketing', requiredTraits: { leadership: 0.8, persuasion: 0.8, communication: 0.8, planning: 0.8, decisiveness: 0.8 } },
  { name: 'PR Specialist', nameAr: 'أخصائي علاقات عامة', description: 'بناء وإدارة صورة المؤسسة', category: 'marketing', requiredTraits: { communication: 0.9, empathy: 0.7, creativity: 0.7, extraversion: 0.8, persuasion: 0.7 } },

  // ═══════════════════════════════════════
  // الهندسة والصيانة
  // ═══════════════════════════════════════
  { name: 'Civil Engineer', nameAr: 'مهندس مدني', description: 'تصميم والإشراف على المشاريع الإنشائية', category: 'engineering', requiredTraits: { analytical: 0.8, planning: 0.8, detail: 0.8, technical: 0.9, leadership: 0.7 } },
  { name: 'Electrical Engineer', nameAr: 'مهندس كهربائي', description: 'تصميم وصيانة الأنظمة الكهربائية', category: 'engineering', requiredTraits: { technical: 0.9, logical: 0.8, troubleshooting: 0.8, detail: 0.8, discipline: 0.8 } },
  { name: 'Mechanical Engineer', nameAr: 'مهندس ميكانيكي', description: 'تصميم وصيانة الأنظمة الميكانيكية', category: 'engineering', requiredTraits: { technical: 0.9, analytical: 0.8, troubleshooting: 0.8, creativity: 0.6, logical: 0.8 } },
  { name: 'Maintenance Tech', nameAr: 'فني صيانة', description: 'صيانة وإصلاح المعدات والأجهزة', category: 'engineering', requiredTraits: { troubleshooting: 0.9, technical: 0.8, persistence: 0.8, detail: 0.7, patience: 0.7 } },
  { name: 'Site Supervisor', nameAr: 'مشرف موقع', description: 'الإشراف على سير العمل في الموقع', category: 'engineering', requiredTraits: { leadership: 0.8, organization: 0.8, technical: 0.7, communication: 0.8, stress: 0.8 } },

  // ═══════════════════════════════════════
  // القانون والامتثال
  // ═══════════════════════════════════════
  { name: 'Legal Advisor', nameAr: 'مستشار قانوني', description: 'تقديم الاستشارات والأحكام القانونية', category: 'legal', requiredTraits: { critical: 0.9, investigation: 0.8, compliance: 0.8, logical: 0.9, communication: 0.7 } },
  { name: 'Compliance Officer', nameAr: 'أخصائي امتثال', description: 'ضمان الامتثال للأنظمة واللوائح', category: 'legal', requiredTraits: { compliance: 0.9, detail: 0.8, critical: 0.8, integrity: 0.9, investigation: 0.7 } },
  { name: 'Legal Contract Review', nameAr: 'مراجع عقود قانوني', description: 'مراجعة العقود من الناحية القانونية', category: 'legal', requiredTraits: { critical: 0.9, detail: 0.9, investigation: 0.8, compliance: 0.8, accuracy: 0.8 } },
  { name: 'Legal Affairs', nameAr: 'مسؤول الشؤون القانونية', description: 'إدارة المسائل والنزاعات القانونية', category: 'legal', requiredTraits: { compliance: 0.8, investigation: 0.8, communication: 0.8, critical: 0.8, confidentiality: 0.9 } },

  // ═══════════════════════════════════════
  // التعليم والتدريب
  // ═══════════════════════════════════════
  { name: 'Trainer', nameAr: 'مدرب', description: 'تقديم الدورات التدريبية للموظفين', category: 'training', requiredTraits: { communication: 0.9, patience: 0.9, empathy: 0.8, creativity: 0.7, extraversion: 0.8 } },
  { name: 'Instructional Designer', nameAr: 'مصمم محتوى تعليمي', description: 'تصميم المواد والبرامج التعليمية', category: 'training', requiredTraits: { creativity: 0.9, analytical: 0.7, communication: 0.7, curiosity: 0.8, methodical: 0.7 } },
  { name: 'Training Coordinator', nameAr: 'منسق تدريب', description: 'تنسيق وجدولة البرامج التدريبية', category: 'training', requiredTraits: { organization: 0.9, communication: 0.8, coordination: 0.9, planning: 0.8, detail: 0.7 } },
  { name: 'Educational Supervisor', nameAr: 'مشرف تعليمي', description: 'الإشراف على جودة العمليات التعليمية', category: 'training', requiredTraits: { leadership: 0.8, communication: 0.8, critical: 0.8, empathy: 0.7, planning: 0.8 } },

  // ═══════════════════════════════════════
  // الصحة والسلامة
  // ═══════════════════════════════════════
  { name: 'HSE Specialist', nameAr: 'أخصائي صحة وسلامة', description: 'ضمان تطبيق معايير الصحة والسلامة', category: 'hse', requiredTraits: { vigilance: 0.9, detail: 0.8, compliance: 0.9, communication: 0.7, stress: 0.8 } },
  { name: 'Safety Inspector', nameAr: 'مفتش سلامة', description: 'فحص مواقع العمل واكتشاف المخاطر', category: 'hse', requiredTraits: { detail: 0.9, vigilance: 0.9, compliance: 0.8, critical: 0.8, investigation: 0.7 } },
  { name: 'Risk Manager', nameAr: 'مسؤول إدارة المخاطر', description: 'تحليل وإدارة المخاطر التشغيلية', category: 'hse', requiredTraits: { analytical: 0.9, critical: 0.8, planning: 0.8, decisiveness: 0.8, investigation: 0.7 } },

  // ═══════════════════════════════════════
  // الجودة والتحسين
  // ═══════════════════════════════════════
  { name: 'Quality Manager', nameAr: 'مدير جودة', description: 'إدارة نظام الجودة وضمان المعايير', category: 'quality', requiredTraits: { methodical: 0.9, critical: 0.8, leadership: 0.7, analytical: 0.8, detail: 0.9 } },
  { name: 'Internal Auditor', nameAr: 'مراجع داخلي', description: 'تدقيق العمليات والتأكد من الالتزام', category: 'quality', requiredTraits: { critical: 0.9, detail: 0.9, investigation: 0.8, compliance: 0.8, accuracy: 0.8 } },
  { name: 'Process Improvement', nameAr: 'أخصائي تحسين عمليات', description: 'تحليل وتحسين سير العمليات', category: 'quality', requiredTraits: { analytical: 0.9, creativity: 0.7, methodical: 0.8, critical: 0.8, coordination: 0.7 } },

  // ═══════════════════════════════════════
  // اللوجستيات والنقل
  // ═══════════════════════════════════════
  { name: 'Warehouse Manager', nameAr: 'مدير مستودعات', description: 'إدارة عمليات المستودعات والتخزين', category: 'logistics', requiredTraits: { organization: 0.9, planning: 0.8, technical: 0.6, leadership: 0.7, detail: 0.8 } },
  { name: 'Supply Chain Coord', nameAr: 'منسق سلسلة إمداد', description: 'تنسيق سلسلة التوريد واللوازم', category: 'logistics', requiredTraits: { planning: 0.9, coordination: 0.9, analytical: 0.7, organization: 0.8, multitasking: 0.8 } },
  { name: 'Shipping Officer', nameAr: 'مسؤول شحن', description: 'إدارة عمليات الشحن والاستلام', category: 'logistics', requiredTraits: { organization: 0.8, detail: 0.8, coordination: 0.8, time_management: 0.8, communication: 0.7 } },
  { name: 'Inventory Controller', nameAr: 'مراقب مخزون', description: 'مراقبة وتتبع المخزون والمواد', category: 'logistics', requiredTraits: { detail: 0.9, accuracy: 0.9, organization: 0.8, discipline: 0.8, mathematical: 0.7 } },
];
