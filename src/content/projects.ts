import type { Localized } from '@/lib/utils';

export type ProjectCategory = 'released' | 'lab' | 'concept';
export interface Project {
  id: string;
  number: string;
  name: string;
  category: ProjectCategory;
  status: Localized;
  type: Localized;
  description: Localized;
  detail: Localized;
  features: Localized[];
  tags: string[];
  package?: string;
  download?: string;
}

export const projects: Project[] = [
  {
    id: 'ogra', number: '01', name: 'MIX OGRA', category: 'released',
    status: { ar: 'متاح للتحميل', en: 'Released' },
    type: { ar: 'تطبيق أندرويد · أدوات يومية', en: 'Android app · Everyday utility' },
    description: { ar: 'الحسبة الصح، من غير لخبطة.', en: 'Every fare. Accounted for.' },
    detail: { ar: 'حاسبة ذكية لأجرة المواصلات المصرية. بتحسب الأجرة والإيراد المتوقع، وتوضّح الزيادة أو العجز والركاب اللي لسه مدفعوش، بالجنيه والقرش.', en: 'A smart fare-collection calculator for Egyptian public transport. Track fares, expected revenue, surplus or shortage, and unpaid riders in Egyptian pounds and piastres.' },
    features: [{ ar: 'حساب الأجرة والإيراد المتوقع', en: 'Fare & expected-revenue calculation' }, { ar: 'متابعة الزيادة والعجز', en: 'Surplus & shortage tracking' }, { ar: 'الجنيه المصري والقرش', en: 'EGP & piastre support' }],
    tags: ['Android', 'EGP', 'Utility'], package: 'com.mixogra.app',
    download: 'https://www.mediafire.com/file/mvjf32oshcz92br/Mix_Ogra.apk/file',
  },
  {
    id: 'dj', number: '02', name: 'MIX DJ STUDIO', category: 'released',
    status: { ar: 'نسخة تجريبية', en: 'Beta released' },
    type: { ar: 'تطبيق أندرويد · معالجة صوت', en: 'Android app · Audio processing' },
    description: { ar: 'نفس التراك. إحساس تاني.', en: 'Same track. Different feeling.' },
    detail: { ar: 'مساحتك لتجربة الصوت: Slowed + Reverb، تغيير السرعة، فلاتر ريمكس، قرص تفاعلي للتنقّل، وتحليل التراكات العربية والأجنبية. النسخة التجريبية متاحة، وتحديث كبير قيد التطوير.', en: 'An audio playground with Slowed + Reverb, speed adjustment, remix filters, a spinning-disc seeker, and Arabic/international track analysis. Beta available; a major update is in progress.' },
    features: [{ ar: 'Slowed + Reverb وتغيير السرعة', en: 'Slowed + Reverb & speed control' }, { ar: 'فلاتر ريمكس وتنقّل بالقرص', en: 'Remix filters & disc seeking' }, { ar: 'تحديث رئيسي قيد التطوير', en: 'Major update in progress' }],
    tags: ['Android', 'Audio', 'Slowed + Reverb'], package: 'com.mixdj.studio',
    download: 'https://www.mediafire.com/file/nlkroziasge00s0/MIX_DJ_STUDIO.apk/file',
  },
  {
    id: 'cyber', number: '03', name: 'MIX CYBER LAB', category: 'lab',
    status: { ar: 'مبادرة مستمرة', en: 'Active initiative' },
    type: { ar: 'شبكات وأمن سيبراني', en: 'Networks & cybersecurity' },
    description: { ar: 'افهم النظام. اختبر الفكرة.', en: 'Understand systems. Test ideas.' },
    detail: { ar: 'مساحة بحث وتعلّم عملي للشبكات والأمن السيبراني باستخدام Kali Linux، من خلال تجارب في بيئات معملية معزولة ومصرّح بها.', en: 'Ongoing networking and cybersecurity research using Kali Linux, with hands-on experiments in isolated, authorized lab environments.' },
    features: [{ ar: 'تجارب شبكات عملية', en: 'Hands-on network experiments' }, { ar: 'تعلّم وبحث مستمر', en: 'Ongoing learning & research' }, { ar: 'بيئات معملية معزولة', en: 'Isolated lab environments' }],
    tags: ['Kali Linux', 'Networking', 'Research'],
  },
  {
    id: 'move', number: '04', name: 'MIX MOVE', category: 'concept',
    status: { ar: 'فكرة · مرحلة مبكرة', en: 'Early-stage concept' },
    type: { ar: 'تجربة تقمّص أدوار واقعية', en: 'Real-life RPG' },
    description: { ar: 'حوّل يومك لمستوى جديد.', en: 'Make real life your next level.' },
    detail: { ar: 'تصوّر لتطبيق يحوّل نشاطك الحقيقي لتقدّم: نقاط خبرة، مستويات، ومهام يومية. المشروع في مرحلة الفكرة.', en: 'A concept that turns real-world activity into progression through XP, levels, and daily missions. Currently at the concept stage.' },
    features: [{ ar: 'نقاط خبرة ومستويات', en: 'XP & levels' }, { ar: 'مهام يومية', en: 'Daily missions' }], tags: ['RPG', 'Gamification'],
  },
  {
    id: 'sora', number: '05', name: 'MIX SORA', category: 'concept',
    status: { ar: 'فكرة · مرحلة مبكرة', en: 'Early-stage concept' },
    type: { ar: 'صور وذكاء اصطناعي', en: 'AI & photography' },
    description: { ar: 'كل صورة، ليها معالجتها.', en: 'Enhancement that sees the image.' },
    detail: { ar: 'تصوّر لتطبيق تحليل وتحسين صور بالذكاء الاصطناعي، بمعالجة تراعي محتوى كل صورة واتجاه للعمل دون اتصال.', en: 'An AI photo-analysis and retouching concept focused on image-aware enhancement and an offline-first direction.' },
    features: [{ ar: 'تحليل محتوى الصورة', en: 'Image-aware analysis' }, { ar: 'تحسين وتنقيح الصور', en: 'Enhancement & retouching' }], tags: ['AI', 'Photo tools'],
  },
  {
    id: 'obsidian', number: '06', name: 'MIX OBSIDIAN', category: 'concept',
    status: { ar: 'فكرة · مرحلة مبكرة', en: 'Early-stage concept' },
    type: { ar: 'أداة سطح مكتب لينكس', en: 'Linux desktop utility' },
    description: { ar: 'أدوات بسيطة. تحكّم أعمق.', en: 'Small tools. Deeper control.' },
    detail: { ar: 'أداة سطح مكتب أصلية مخطّط لها على لينكس باستخدام Python وSQLite. النطاق التفصيلي ما زال قيد التحديد.', en: 'A planned native Linux desktop utility using Python and SQLite. The detailed product scope is still being defined.' },
    features: [{ ar: 'اتجاه لسطح مكتب لينكس', en: 'Native Linux direction' }, { ar: 'Python وSQLite', en: 'Python & SQLite' }], tags: ['Linux', 'Python', 'SQLite'],
  },
  {
    id: 'clone', number: '07', name: 'MIX CLONE', category: 'concept',
    status: { ar: 'فكرة · مرحلة مبكرة', en: 'Early-stage concept' },
    type: { ar: 'تجارب برمجية وأتمتة', en: 'Software experiments & automation' },
    description: { ar: 'فكّر في الطريقة من جديد.', en: 'Rethink the way it works.' },
    detail: { ar: 'مشروع تجريبي لاستكشاف إعادة بناء البرمجيات والأتمتة. في مرحلة الفكرة، دون منتج متاح حاليًا.', en: 'An experimental software-cloning and automation concept. At an early stage, with no released product yet.' },
    features: [{ ar: 'تجارب برمجية', en: 'Software experimentation' }, { ar: 'استكشاف الأتمتة', en: 'Automation exploration' }], tags: ['Automation', 'Experimental'],
  },
];
