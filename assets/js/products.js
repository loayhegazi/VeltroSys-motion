/* Store wiring. Fill these in when the business details arrive; the store picks them up with no other change. */
window.VX_STORE = {
  requestEndpoint: '',   /* form endpoint (Web3Forms / Formspree / Apps Script) that receives product requests */
  whatsapp: '',          /* business WhatsApp number, international format, digits only, e.g. 201012345678 */
  instapay: ''           /* InstaPay address shown on the payment card */
};

/* Catalogue with example prices in EGP. Figures are Egyptian market references checked 10 Dec 2026
   and are not offers: the written quote confirms the price, the delivery time and availability. */
window.VX_PRODUCTS = [
{id:'demo-switch',name:'Managed network switch',nameAr:'مبدّل شبكات مُدار',category:'Networking',categoryAr:'الشبكات',
 spec:'TP-Link Omada SG3428, 24-port Gigabit L2+ managed, 4 SFP ports',
 specAr:'TP-Link Omada SG3428، 24 منفذ جيجابت L2+ مُدار، 4 منافذ SFP',
 price:10389,unit:'per switch',unitAr:'للوحدة',
 delivery:'In stock at Egyptian suppliers · 3-5 working days',deliveryAr:'متوفر لدى الموزعين في مصر · 3-5 أيام عمل',
 description:'Example product for a connected office network. Final model, port count and PoE needs are confirmed on the quote.',descriptionAr:'منتج توضيحي لشبكة مكتب. يتم تأكيد الموديل النهائي وعدد المنافذ واحتياج PoE في عرض السعر.',demo:true},
{id:'demo-firewall',name:'Business firewall',nameAr:'جدار حماية للأعمال',category:'Security',categoryAr:'الحماية',
 spec:'FortiGate 40F, 10 GE ports, 1 year FortiCare',
 specAr:'FortiGate 40F، 10 منافذ جيجابت، سنة FortiCare',
 price:20042,unit:'per unit',unitAr:'للوحدة',
 delivery:'In stock at Egyptian suppliers · 3-5 working days',deliveryAr:'متوفر لدى الموزعين في مصر · 3-5 أيام عمل',
 description:'Example security appliance. The right model depends on your internet speed and how many sites you connect.',descriptionAr:'جهاز حماية توضيحي. يعتمد اختيار الموديل على سرعة الإنترنت وعدد الفروع.',demo:true},
{id:'demo-backup',name:'Backup storage',nameAr:'وحدة تخزين للنسخ الاحتياطي',category:'Storage',categoryAr:'التخزين',
 spec:'Synology DS223j, 2 bays, 1 GB RAM, disks separate',
 specAr:'Synology DS223j، خانتان، 1 جيجا رام، الأقراص منفصلة',
 price:15741,unit:'per unit, without disks',unitAr:'للوحدة بدون أقراص',
 delivery:'In stock · 2 × 4 TB WD Red adds about EGP 17,000',deliveryAr:'متوفر · قرصان 4 تيرا WD Red بحوالي 17,000 ج.م إضافية',
 description:'Example storage device. Capacity and backup routine are set with you before delivery.',descriptionAr:'جهاز تخزين توضيحي. يتم تحديد السعة وخطة النسخ الاحتياطي معك قبل التسليم.',demo:true},
{id:'demo-camera',name:'IP security camera',nameAr:'كاميرا مراقبة شبكية',category:'CCTV',categoryAr:'المراقبة',
 spec:'Hikvision DS-2CD1123G0E-I, 2 MP, 30 m IR, PoE, IP67',
 specAr:'Hikvision DS-2CD1123G0E-I، 2 ميجابكسل، 30 متر أشعة، PoE، IP67',
 price:1990,unit:'per camera',unitAr:'للكاميرا',
 delivery:'In stock · installation quoted separately',deliveryAr:'متوفر · التركيب بعرض سعر منفصل',
 description:'Example CCTV product. Coverage and cabling decide how many cameras and which recorder.',descriptionAr:'منتج CCTV توضيحي. التغطية والكابلات تحدد عدد الكاميرات والمسجل.',demo:true},
{id:'license-windows',name:'Windows 11 Pro',nameAr:'Windows 11 Pro',category:'Software licences',categoryAr:'تراخيص البرامج',
 spec:'Retail licence for one PC, digital delivery',
 specAr:'ترخيص تجزئة لجهاز واحد، تسليم رقمي',
 price:7099,unit:'per licence',unitAr:'للترخيص',
 delivery:'Delivered by email after payment · same day',deliveryAr:'يُسلَّم بالبريد الإلكتروني بعد الدفع · نفس اليوم',
 description:'Microsoft Store Egypt price. Volume and OEM options are quoted for business fleets.',descriptionAr:'سعر متجر مايكروسوفت مصر. تُسعَّر خيارات الترخيص بالحجم وOEM لأجهزة الشركات.',demo:true,license:true},
{id:'license-server',name:'Windows Server',nameAr:'Windows Server',category:'Software licences',categoryAr:'تراخيص البرامج',
 spec:'Windows Server 2022 Standard, 16 cores',
 specAr:'Windows Server 2022 Standard، 16 نواة',
 price:8999,unit:'per licence',unitAr:'للترخيص',
 delivery:'Delivered by email after payment · same day',deliveryAr:'يُسلَّم بالبريد الإلكتروني بعد الدفع · نفس اليوم',
 description:'Server licensing reviewed against your cores and access licences before you buy.',descriptionAr:'تتم مراجعة تراخيص الخادم حسب الأنوية وتراخيص الوصول قبل الشراء.',demo:true,license:true},
{id:'license-office',name:'Microsoft Office',nameAr:'Microsoft Office',category:'Software licences',categoryAr:'تراخيص البرامج',
 spec:'Office Professional Plus 2021, one PC, perpetual',
 specAr:'Office Professional Plus 2021، جهاز واحد، دائم',
 price:3960,unit:'per licence',unitAr:'للترخيص',
 delivery:'Delivered by email after payment · same day',deliveryAr:'يُسلَّم بالبريد الإلكتروني بعد الدفع · نفس اليوم',
 description:'Perpetual licence for teams that do not need a subscription.',descriptionAr:'ترخيص دائم للفرق التي لا تحتاج اشتراكاً.',demo:true,license:true},
{id:'license-m365',name:'Microsoft 365',nameAr:'Microsoft 365',category:'Software licences',categoryAr:'تراخيص البرامج',
 spec:'Business Basic, annual, web and mobile apps, 1 TB mail',
 specAr:'Business Basic، سنوي، تطبيقات الويب والموبايل، 1 تيرا بريد',
 price:439,unit:'per user / month',unitAr:'للمستخدم شهرياً',
 delivery:'Billed yearly, +14% VAT · activated in 1 working day',deliveryAr:'فوترة سنوية + 14% ضريبة · تفعيل خلال يوم عمل',
 description:'Business Standard and Premium are quoted the same way when you need desktop apps.',descriptionAr:'يتم تسعير Business Standard وPremium بنفس الطريقة عند الحاجة لتطبيقات سطح المكتب.',demo:true,license:true}
];
