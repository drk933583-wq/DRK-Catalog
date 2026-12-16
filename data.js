// قاعدة البيانات: لإضافة رمز أضف سطرًا إلى XYG_DATA بنفس الحقول. لا تضف معلومة دون مصدر.
const SOURCES={
ameca:["AMECA glazing compliance list (2015-09-11)","https://www.ameca.org/wp-content/uploads/2015/09/AMECA-List-of-FMVSS-205-and-ANSI-Z26.1-Compliant-Glazing-Material-September-11-2015.pdf"],
dot:["DOT code list (third-party copy)","https://www.citsa.com.mx/en/images/Normas/DOT_list.pdf"],
forum:["Glass stamp reported on a forum","https://pub24.bravenet.com/forum/static/show.php?usernum=2036554146&frmid=6&msgid=911814"],
bhp:["Team-BHP forum","https://www.team-bhp.com/forum/technical-stuff/175069-automotive-window-glass-codes.html"],
cfr:["49 CFR 571.205","https://www.law.cornell.edu/cfr/text/49/571.205"],
r43:["UN Regulation No. 43","https://eur-lex.europa.eu/eli/reg/2014/43(2)/oj/eng/pdf"],
ece:["UNECE TRANS/WP.29/671","https://digitallibrary.un.org/record/1492829/files/%5EE_ECE_%5ETRANS_WP-29_671-EN.pdf"],
nz:["NZTA glazing manual","https://vehicleinspection.nzta.govt.nz/virms/entry-certification/i-and-c/vision/glazing"],
ccc:["Fuyao lexicon (CCC definition)","https://www.fygi.com/en/lexicon/details_608_15865.html"]};
const V="Verified",P="Partially Verified",U="Unknown";
const XYG_DATA=[];
const add=(code,cat,ar,en,src,status=V)=>XYG_DATA.push({code,cat,ar,en,src,status});
// أرقام الموديل M كما وردت في قائمة AMECA: [AS, اللون, الأرقام]
[[1,"Brown","1148 1158 1168"],[1,"Clear","150 158 168"],[1,"Blue","348 358"],[1,"Green","650 658 668"],[2,"Green","1464 1564 550 560"],[2,"Clear","2264 235 260 540"],[3,"Grey","1235"],[3,"Brown","2640"]]
.forEach(([as,color,list])=>list.split(" ").forEach(n=>add("M-"+n,"product",`رقم موديل زجاج (Model number) مسجل لـ XYG تحت DOT-563، تصنيف AS-${as}، اللون ${color}. ليس رقم قطعة تجاري، ولا يوجد مصدر يفسر خانات الرقم منفردة.`,`Glazing model number listed for XYG under DOT-563: AS-${as}, ${color}. Not a commercial part number; no source explains its individual digits.`,"ameca")));
add("XYG","brand","العلامة المسجلة في قائمة AMECA لشعار Xinyi Automobile Glass.","Mark listed by AMECA as the Xinyi Automobile Glass logo.","ameca");
add("DOT-563","brand","رمز الشركة المصنعة لدى DOT المرتبط بزجاج XYG. اسم المنشأة في قائمة الرموز: Shenzhen Automotive Glass Manufacturing، الصين. قد يظهر أيضًا تحت علامات تجارية أخرى، فلا يعني وحده أن العلامة XYG.","DOT manufacturer code tied to XYG glass (Shenzhen Automotive Glass Manufacturing, China). Other brands may carry it too.","ameca");
add("E000039","brand","رقم مصنع CCC ورد على زجاج Xinyi في بلاغات منتديات فقط.","CCC factory number reported on Xinyi glass in forums only.","bhp",P);
add("E000199","brand","رقم CCC ورد مع Xinyi في منتدى فقط.","CCC number reported with Xinyi in a forum only.","bhp",P);
add("43R-001533","brand","رقم اعتماد ECE R43 شوهد في ختم واحد منقول في منتدى؛ لا يُعمم على كل منتجات XYG.","ECE R43 approval number seen on one reported stamp; do not generalise.","forum",P);
add("DOT","standard","رمز يضيفه المصنع مع رقمه المعيّن من NHTSA للتصديق على مطابقة FMVSS 205.","Added with the NHTSA-assigned maker number to certify FMVSS 205 compliance.","cfr");
add("FMVSS 205","standard","المعيار الأمريكي لمواد الزجاج في المركبات، ويعتمد ANSI/SAE Z26.1-1996.","US vehicle glazing standard; incorporates ANSI/SAE Z26.1-1996.","cfr");
add("AS1","standard","زجاج صالح للاستخدام في أي موضع بالمركبة، بما فيه الزجاج الأمامي.","May be used anywhere in the vehicle, including the windscreen.","nz");
add("AS2","standard","صالح لأي موضع عدا الزجاج الأمامي.","Anywhere except the windscreen.","nz");
add("AS3","standard","للزجاج الخلفي والجانبي الخلفي فقط.","Rear and rear side windows only.","nz");
add("ECE R43","standard","لائحة الأمم المتحدة لاعتماد زجاج الأمان وتركيبه. تظهر غالبًا بصيغة 43R.","UN regulation on approval of safety glazing; often printed as 43R.","r43");
add("E-MARK","standard","علامة E داخل دائرة يليها رقم الدولة المانحة للاعتماد (مثل 1 لألمانيا)، وليست بلد الصنع بالضرورة.","Circled E plus the number of the approving country (e.g. 1 Germany), not necessarily the country of manufacture.","ece");
add("E1","standard","اعتماد ECE صادر عن ألمانيا.","ECE approval granted by Germany.","ece");
add("CCC","standard","شهادة الصين الإلزامية (China Compulsory Certification).","China Compulsory Certification.","ccc");
add("DATE CODE","extra","أرقام ونقاط تاريخ التصنيع: لم أجد مصدرًا رسميًا من XYG يشرح طريقة قراءتها.","Date digits/dots: no official XYG source found for reading them.",null,U);
add("PART NUMBER","extra","ترقيم القطع التجاري على الملصق: لم يُعثر على وثيقة XYG رسمية تشرح تركيبه.","Commercial part numbering: no official XYG document found explaining its structure.",null,U);
add("A / ACOUSTIC","extra","رموز التجهيزات (عزل صوتي، حساس، تسخين...): لا يوجد اختصار XYG رسمي موثق هنا.","Feature abbreviations (acoustic, sensor, heated): no official XYG abbreviation verified.",null,U);

Object.assign(SOURCES,{label:["صورة ملصق XYG من الشركة","assets/label.jpg"],stamp:["صورة ختم XYG من الشركة","assets/stamp.jpg"],
tis:["TISI: TIS 2602-2556","https://service.tisi.go.th/fulltext/TIS-2602-2556.pdf"],
ni:["DfI Northern Ireland: glazing marks","https://www.infrastructure-ni.gov.uk/sites/default/files/publications/infrastructure/glass-and-view-of-the-road-feb23.pdf"],
slash:["SlashGear: country marks","https://www.slashgear.com/1786532/windshield-glass-number-letter-code-meaning"],
argic:["ARGIC/Eurocode guide","https://vintoglass.com/guides/argic-eurocode-explained"],
euro:["Eurocode example (forum)","https://lexusownersclub.co.uk/forum/topic/80770-gs450h-windscreen-info"]});
Object.assign(XYG_DATA.find(e=>e.code==="E000039"),{status:V,src:"stamp",ar:"رقم CCC المطبوع على ختم وملصق XYG (ظاهر في صور الشركة).",en:"CCC number printed on XYG stamp and label."});
add("M-848","product","رقم موديل الزجاج على ختم زجاج XYG مصفح تصنيف AS1.","Glazing model number on an XYG laminated AS1 stamp.","stamp");
add("43R-001853","brand","رقم اعتماد ECE R43 المطبوع على ختم XYG.","ECE R43 approval number on the XYG stamp.","stamp");
add("LAMINATED","standard","زجاج مصفح (طبقتان بينهما طبقة بلاستيكية).","Laminated safety glass.","nz");
add("//","standard","رقم روماني II بجوار علامة E: زجاج أمامي مصفح عادي حسب ترميز R43.","Roman II by the E-mark: ordinary laminated windscreen (R43).","ni");
add("TIS 2602-2556","standard","المعيار الصناعي التايلاندي لزجاج الأمان للمركبات (مع شعار TISI الدائري).","Thai standard for vehicle safety glazing.","tis");
add("TISI","standard","علامة المعهد التايلاندي للمعايير الصناعية.","Thai Industrial Standards Institute mark.","slash");
add("SABS","standard","علامة اعتماد جنوب أفريقيا.","South African approval mark.","slash");
add("SNI","standard","ظاهرة على الختم. يُعرف SNI بأنه المعيار الوطني الإندونيسي، لكني لم أوثقه بمصدر هنا.","On the stamp. SNI is generally the Indonesian National Standard; not sourced here.",null,P);
add("N-MARK","extra","الشعار الذي يشبه حرف N بين خطين: لم يُتحقق من الجهة المانحة.","The striped N logo: issuer not verified.",null,U);
add("A↓S1","standard","خط AS1: الزجاج في اتجاه السهم يحقق متطلب نفاذ الضوء 70%.","AS1 line: glass in the arrow direction meets 70% light transmission.","nz");
add("Eurocode 4457","product","أول 4 أرقام في Eurocode تحدد موديل السيارة. اسم السيارة المقابل للرقم 4457 غير متحقق منه.","First 4 digits identify the vehicle model; which car 4457 is was not verified.","argic",P);
add("Eurocode A","product","الحرف A بعد رقم السيارة: زجاج أمامي.","A = windscreen.","argic",P);
add("GN","product","لون الزجاج أخضر.","Green tint.","euro",P);
add("Eurocode V","product","V: فتحة رؤية رقم الشاسيه VIN.","V = VIN notch/window.","euro",P);
add("M, O, LFW/X, GTN","product","باقي حروف الملصق: لم يتم التحقق من معناها. لا تعتمد على تخمينها.","Remaining label letters: meaning not verified.",null,U);
add("SL220126248","extra","رقم تسلسلي/تشغيل على الملصق؛ تركيبه غير موثق.","Serial/batch number on the label; structure undocumented.","label",U);
add("22 + ••••••","extra","كود تاريخ الإنتاج على الختم. الرقم 22 يُرجح أنه سنة 2022، وطريقة قراءة النقاط لدى XYG غير موثقة.","Date code; 22 likely means 2022, dot method undocumented.","stamp",P);
const EXAMPLES={label:["Eurocode 4457","Eurocode A","GN","Eurocode V","M, O, LFW/X, GTN","SL220126248","XYG","E000039","CCC","ECE R43","FMVSS 205","A↓S1"],
stamp:["XYG","LAMINATED","DOT-563","AS1","M-848","E000039","CCC","E1","E-MARK","//","43R-001853","TIS 2602-2556","TISI","SABS","SNI","N-MARK","22 + ••••••"]};
add("DOT-750","brand","مسجل باسم XYG (HK), Ltd. في Yuen Long، هونغ كونغ.","Registered to XYG (HK), Ltd., Yuen Long, Hong Kong.","dot");
[["E2","فرنسا","France"],["E4","هولندا","Netherlands"],["E6","بلجيكا","Belgium"],["E11","المملكة المتحدة","United Kingdom"],["E13","لوكسمبورغ","Luxembourg"]].forEach(([c,a,e])=>add(c,"standard","اعتماد ECE صادر من "+a+".","ECE approval granted by "+e+".","ece"));
add("I","standard","بجوار علامة E: زجاج أمامي مقسّى.","By the E-mark: toughened windscreen.","ni");
add("III","standard","بجوار علامة E: زجاج أمامي مصفح معالج.","By the E-mark: treated laminated windscreen.","ni");
