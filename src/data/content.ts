// ============================================================
// كل الصور — استخدم المتغير في حقل src داخل أي بطاقة photo
// التعليق جنب كل صورة يوصف محتواها عشان يسهّل الربط
// ============================================================

// — صور مربوطة فعلاً —
import imgTea from "../assets/IMG_7372.jpeg"; // شاهي نعناع على الطاولة
import imgCars from "../assets/IMG_7375.jpeg"; // تجهيزات السيارات
import testing from "../assets/IMG_7385.jpeg"; // اجتماع اختبار المنصة
import imgExcelRahaf from "../assets/IMG_7386.jpeg"; // إكسل المراكز (مركز رهف الاموره)
import imgUpdates from "../assets/IMG_7397.jpeg"; // App Store Connect / بناء التطبيق
import imgThaiDrink from "../assets/IMG_7489.jpeg"; // مشروب أخضر بارد (شاي تايلاندي)
import imgJuices from "../assets/IMG_7495.jpeg"; // قوارير عصير باردة
import imgCoffeeReady from "../assets/IMG_7728.jpeg"; // كوب قهوة جاهز مع صندوق حلا
import imgCoffeeBrew from "../assets/IMG_7414.jpeg"; // تحضير قهوة V60
import imgThroat from "../assets/IMG_7533.JPG"; // أقراص حلق ("حلقي يعورني")
import imgFieldHelp from "../assets/IMG_7453.jpeg"; // شخصين من الفريق يشتغلون على الشاشة
import imgHeadphones from "../assets/IMG_7504.jpeg"; // سماعات وأغنية تشتغل على اللابتوب
import imgDeskLaptop from "../assets/IMG_7417.jpeg"; // مكتب وعليه لابتوب وآيباد
import imgBannerQr from "../assets/IMG_7535.jpeg"; // بانر فيه QR في المكتب
import imgEidBreakfast from "../assets/IMG_7776.JPG"; // فطور العيد — أكل مرصوص ("انجازات لمى")

// — صور جاهزة للاستخدام (لسا غير مربوطة) —
import imgFloorLaptops from "../assets/IMG_7507.JPG"; // لابتوبات على الأرض — بروفات ورشات المراقبين
import imgDashboardDesk from "../assets/IMG_7516.jpeg"; // مكتب وشاشة كبيرة فيها رسوم بيانية
import imgLegoBunny from "../assets/IMG_7714.jpeg"; // مجسم ليقو وردي قدام اللابتوب
import imgOpsScreen from "../assets/IMG_7760.JPG"; // المنصة (operations) على شاشة كبيرة + لابتوب
import imgRadioTerminal from "../assets/IMG_7764.jpeg"; // جهاز اتصال PoC قدام تيرمنال بناء
import imgFarewellCake from "../assets/IMG_7792.JPG"; // كيكة وداع "باي باي"
import imgPraiseMsg from "../assets/IMG_7799.PNG"; // رسالة عبدالمجيد بكر مادحة للتطبيق
import imgThanksChocolate from "../assets/IMG_7845.jpeg"; // شوكولاتة وبطاقات شكر
import imgWhiteboardOrange from "../assets/IMG_7850.jpeg"; // سبورة بخط برتقالي (نِسب ٣٣٪)
import imgWhiteboardNight from "../assets/IMG_7851.jpeg"; // سبورة/زجاج بخط ليلي في المكتب

// — لقطات شاشة (ما تأكدت من محتواها بعد) —
import shot1 from "../assets/screenshot-1.png";
import shot2 from "../assets/screenshot-2.png";
import shot3 from "../assets/screenshot-3.png";
import shot4 from "../assets/screenshot-4.png";
import shot5 from "../assets/screenshot-5.png";

/**
 * لوحة الصور المتاحة — كل صورة لسا غير مربوطة موجودة هنا.
 * الفايدة: تمنع أخطاء "import غير مستخدم" وتعطيك مرجع سريع.
 * لما تبي تستخدم صورة، حط متغيرها في حقل src داخل أي بطاقة photo:
 *   { kind: "photo", scene: "peak", caption: "...", text: "...", src: imgEidBreakfast }
 * تقدر تتركها هنا حتى بعد ما تستخدمها — ما يضر.
 */
export const availableImages = {
  imgDeskLaptop, // مكتب وعليه لابتوب وآيباد
  imgFloorLaptops, // بروفات ورشات المراقبين
  imgDashboardDesk, // شاشة كبيرة فيها رسوم بيانية
  imgBannerQr, // بانر فيه QR
  imgLegoBunny, // مجسم ليقو وردي
  imgOpsScreen, // المنصة على شاشة كبيرة
  imgRadioTerminal, // جهاز اتصال PoC قدام تيرمنال
  imgEidBreakfast, // فطور العيد
  imgFarewellCake, // كيكة وداع "باي باي"
  imgPraiseMsg, // رسالة مادحة للتطبيق
  imgThanksChocolate, // شوكولاتة وبطاقات شكر
  imgWhiteboardOrange, // سبورة بخط برتقالي
  imgWhiteboardNight, // سبورة بخط ليلي
  shot1,
  shot2,
  shot3,
  shot4,
  shot5,
};

export type Memory =
  | {
      kind: "photo";
      scene: "dawn" | "peak" | "sunset";
      caption: string;
      text: string;
      /** الصورة الحقيقية — استوردها فوق وحطها هنا. لو فاضي يرسم مشهد SVG */
      src?: string;
      /** وصف الصورة لقارئ الشاشة */
      alt?: string;
    }
  | { kind: "note"; text: string }
  | { kind: "incident"; title: string; text: string; emoji: string }
  | { kind: "map" }
  | {
      kind: "message";
      from: string;
      time?: string;
      text: string;
      reply?: string;
    };

/** Short connective lines between memories — never dense paragraphs. */
export type StreamItem = { kind: "interlude"; text: string } | Memory;

// موسم حج ١٤٤٧هـ — من عيون الفريق التقني والعمليات
export const stream: StreamItem[] = [
  { kind: "interlude", text: "مستعديييين؟؟؟" },
  { kind: "interlude", text: "يلللا نبدأ" },
  {
    kind: "photo",
    scene: "dawn",
    caption: "اول يوم في الموسم: 15 ذو القعدة",
    text: "هنا كنا نشرب شاهي نعناع ونروق استعدادًا لاننا نطلع برودكشن، بعد مليون تست وسيناريو سويناه نتاكد فيهم ان كل شيء مستقر",
    src: imgTea,
    alt: "شاهي نعناع على طاولة الفريق",
  },
  {
    kind: "photo",
    scene: "dawn",
    caption: "اول يوم في الموسم: 15 ذو القعدة",
    text: "فنفس اليوم كان فيه تجهيزات حتى للسيارات، قبلها ما كنت مستوعبه اننا من جد من جد دخلنا الموسم مو استهبال",
    src: imgCars,
    alt: "تجهيزات السيارات اول يوم بالموسم",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "في هذا الموسم عانيت من ادمان جديد، اسمه: ادمان التحديثات، كنت كل يومين انزّل تحديث حتى في اخر يوم فالموسم",
    src: imgUpdates,
    alt: "شاشة App Store Connect وبناء التطبيق",
  },
  {
    kind: "interlude",
    text: "كنا نشرب ونجرّب مشروبات وعصيرات جديدة الله يكثّر خير الفريق",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "مشروب من تايلاند",
    src: imgThaiDrink,
    alt: "مشروب أخضر بارد بأيدي الفريق",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "عصيرات باااارده",
    src: imgJuices,
    alt: "قوارير عصير باردة",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "قهوة رايحه",
    src: imgCoffeeReady,
    alt: "كوب قهوة جاهز مع صندوق حلا",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "قهوة جايّة",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "قهوة تتسوّى",
    src: imgCoffeeBrew,
    alt: "تحضير قهوة بالتقطير V60",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "الين ما حسيت حلقي بدا يلتهب من المشروبات البارده، وطبعا عبير كافحت المرض من اول ما جبت طاريه",
    src: imgThroat,
    alt: "أقراص استحلاب للحلق",
  },
  {
    kind: "interlude",
    text: "اختبارات لا نهائية للتطبيق والمنصة",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "اجتماعات لاختبار المنصة والتطبيق",
    text: "كنا نحاول نختبر المنصة والتطبيق باكثر من طريقة وباكثر من سيناريو عشان نضمن ونتأكد انه مافيه ولا سيناريو غاب عننا",
    src: testing,
    alt: "اجتماع الفريق لاختبار المنصة والتطبيق",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "",
    text: "لا بس هنا بنص التستنق لقينا رهف حاطه فاكسل المراكز مركز اسمه رهف الاموره",
    src: imgExcelRahaf,
    alt: "جدول إكسل للمراكز وفيه مركز باسم رهف الاموره",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "اختبارات حقيقية من الميدان",
    text: "نطلب مساعدة استاذ عبدالله باعظم يسوي كل الاكشنز اللي ممكن يسويها المراقب في الميدان",
    src: imgDeskLaptop,
    alt: "اثنان من الفريق يجرّبون أكشنز المراقب على الشاشة",
  },
  {
    kind: "incident",
    emoji: "🫣",
    title: "م عمر نزل الميدان بنفسه يسوي التستنق كمان!",
    text: "فجأه ونحنا نسوي تستنق الا نلاقي م عمر يرفع بلاغ من الميدان مصور فيه فهد ويسوي تست للتطبيق",
  },
  {
    kind: "incident",
    emoji: "☺️",
    title: "اشعار تحديث التطبيق",
    text: "نزّلنا تحديث كان فيه اشعار يجي للمستخدم كل شوية يقولّه حدث التطبيق وهوا محدثه اخر تحديث الحمدلله عدّا على خير بتصريفة: فيه تحديث نزل فالمتجر بس نستنى ابل يقبلونه عشان كذا يجيكم الاشعار هذا",
  },
  {
    kind: "photo",
    scene: "peak",
    src: shot1,
    caption: "محتواي كان رهف",
    text: "متصله على اخوها الصغير يأكّل سمكتها اللي لها كم يوم ما اكلتها مع ضغط الموسم",
  },
  {
    kind: "photo",
    scene: "peak",
    caption: "محتواي كان رهف",
    text: "ولا اغانيها اللي كان تشتغل باعلى صوت بالسماعه وتسمعها من اخر مكتب في القسم",
    src: imgHeadphones,
    alt: "سماعات على المكتب وأغنية تشتغل على اللابتوب",
  },
  {
    kind: "photo",
    scene: "peak",
    src: imgFieldHelp,
    caption: "مصيبه عدّت بسلام",
    text: "فجأه الفوّاحه اللي كانت للمكتب طرطعت والحمدلله عدت بسلام وماحد تكهرب ولا انلسع",
  },
  {
    kind: "message",
    from: "RKY-IT",
    time: "8:43 PM",
    text:"في مراقبين وقادة من شركات مختلفة مجتمعين مدحوا التطبيق وقالوا الشي الوحيد االي تتفوق فيه ركايا عن الباقيين التطبيق",
    reply: "ذاك اليوم من الفخر ما اعتقد اني قدرت انام..",
  },
  {
    kind: "photo",
    scene: "peak",
    src: imgFloorLaptops,
    caption: "ورشات المراقبين",
    text:"نرتب الكلام بيني انا وعبير ونسوي بروفات ما قبل الورشات",
  },
  {
    kind: "photo",
    scene: "peak",
    src: imgBannerQr,
    caption: "ورشات المراقبين",
    text:"كانت اول تجربة ليا اقدم ورشات التطبيق للمراقبين والصراحة كانت ممتعه",
  },
  { kind: "interlude", text: "بدأت ايام التشغيل واتقسمنا على شفتات.." },
  { kind: "map" },
  {
    kind: "photo",
    scene: "sunset",
    src: shot4,
    caption: "فطور يوم عرفة",
    text: "كانت اكثر وجبة متواضعه اكلتها على الارض مع قهوة عبير ، بس كانت امتع وجبة كمان",
  },
  {
    kind: "photo",
    scene: "sunset",
    src:imgEidBreakfast,
    caption: "فطور العيد",
    text: "لمى اول مره تشتري نواشف اعتقد انه هذي احد انجازاتها اللي تتسجل فالتاريخ، اعتقد وقتها قعدت ١٠ دقايق تصور الفطور من الفخر",
  },
];

export const stats = [
  {
    value: 2_095_793,
    unit: "وجبة",
    line: "لحظة مسؤولية مرّت عبر نظامنا",
    sub: "كل وحدة منها انسجّلت بضغطة زر من الميدان… وخلفها كود كتبناه بإيدينا",
  },
  {
    value: 194,
    unit: "بلاغ",
    line: "قصة وصلتنا عبر النظام",
    sub: "وكل وحدة منها انتهت على خير",
  },
  {
    value: 80,
    unit: "مراقب جودة",
    line: "مستخدم كانوا عيوننا في الميدان",
    sub: "ندعمهم لحظة بلحظة… وهم يعلموننا وش يحتاج الميدان فعلاً",
  },
  {
    value: 58,
    unit: "مركز",
    line: "نقطة متصلة بنفس النظام… بنفس اللحظة",
    sub: "حضور موزّع، وقلب تقني واحد",
  },
];

/** نبض الموسم — fabricated daily curve, peaks during أيام التشريق */
export const pulse = [
  { day: "٥", v: 12 },
  { day: "٦", v: 22 },
  { day: "٧", v: 38 },
  { day: "٨", v: 70 },
  { day: "٩", v: 92 },
  { day: "١٠", v: 100 },
  { day: "١١", v: 96 },
  { day: "١٢", v: 84 },
  { day: "١٣", v: 52 },
  { day: "١٤", v: 18 },
];

export const voices = [
  // { quote: "كنا نشتغل تحت الضغط ونضحك بنفس الوقت", who: "مطوّر تطبيقات" },
  // { quote: "أصعب موسم… لكنه الأقرب لنا", who: "فريق العمليات" },
  // { quote: "ما حسّينا بالتعب إلا بعد النهاية", who: "مهندس باك إند" },
  // { quote: "أجمل شعور… إنك تشوف كودك يخدم ضيوف الرحمن", who: "موبايل ديفلوبر" },
];
