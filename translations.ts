export type Language = "fr" | "en" | "ar";

export interface TranslationDictionary {
  // Navigation / Tabs
  home: string;
  report: string;
  swipe: string;
  leaderboard: string;
  report_problem_btn: string;

  // Header & Branding
  brand_title: string;
  brand_subtitle: string;
  footer_update: string;
  footer_terms: string;
  footer_privacy: string;
  footer_copyright: string;

  // Home View
  hero_tag: string;
  hero_title_accent: string;
  hero_desc: string;
  hero_action: string;
  mission_title: string;
  mission_desc: string;
  solidarity_title: string;
  solidarity_desc: string;
  impact_title: string;
  impact_desc: string;
  stats_title: string;
  stat_reports: string;
  stat_likes: string;
  stat_avg_age: string;
  stat_years: string;
  stat_regions: string;
  map_section_title: string;
  map_section_desc: string;

  // Map Component
  map_interactive: string;
  map_density_title: string;
  map_density_high: string;
  map_density_medium: string;
  map_density_low: string;
  map_selected_region: string;
  map_capital_label: string;
  map_reports_preview: string;
  map_no_reports_yet: string;
  map_btn_report: string;
  map_btn_filter: string;
  map_explore_title: string;
  map_explore_desc: string;
  map_mission_badge: string;
  map_mission_text: string;

  // Report View
  report_success_title: string;
  report_success_desc: string;
  report_success_tip: string;
  report_success_btn_again: string;
  report_success_btn_swipe: string;
  report_new_title: string;
  report_new_desc: string;
  report_error_valid_age: string;
  report_error_select_region: string;
  report_error_desc_len: string;
  report_error_invalid_region: string;
  report_error_submit_fail: string;
  report_label_age: string;
  report_placeholder_age: string;
  report_label_region: string;
  report_placeholder_region: string;
  report_label_desc: string;
  report_placeholder_desc: string;
  report_min_chars: string;
  report_tips_title: string;
  report_tips_text: string;
  report_btn_submitting: string;
  report_btn_submit: string;

  // Swipe View
  swipe_filter_label: string;
  swipe_filter_all: string;
  swipe_no_active_title: string;
  swipe_no_active_desc: string;
  swipe_end_title: string;
  swipe_end_desc: string;
  swipe_btn_restart: string;
  swipe_citoyen_age: string;
  swipe_likes_suffix: string;
  swipe_double_click_hint: string;
  swipe_card_count: string;
  swipe_btn_read_next: string;
  swipe_btn_next: string;

  // Leaderboard View
  lead_badge: string;
  lead_title: string;
  lead_desc: string;
  lead_filter_label: string;
  lead_no_reports: string;
  lead_no_reports_desc: string;
  lead_champ_impact: string;
  lead_vice_champ: string;
  lead_third: string;
  lead_support: string;
  lead_support_action: string;

  // Actions
  action_delete: string;
  delete_confirm: string;
  loading_text: string;
  conn_lost_title: string;
  conn_lost_retry: string;
}

export const translations: Record<Language, TranslationDictionary> = {
  fr: {
    home: "Accueil",
    report: "Signaler",
    swipe: "Défilé",
    leaderboard: "Palmarès",
    report_problem_btn: "Signaler un Problème",
    brand_title: "OBJECTIF 2030",
    brand_subtitle: "ESPACE CITOYEN",
    footer_update: "MISE À JOUR : IL Y A QUELQUES SECONDES",
    footer_terms: "Conditions d'utilisation",
    footer_privacy: "Confidentialité",
    footer_copyright: "© 2026 MAROC CITOYEN",
    hero_tag: "La Voix Solidaire des Régions du Maroc",
    hero_title_accent: "OBJECTIF 2030",
    hero_desc: "Une plateforme citoyenne, structurée et engagée, conçue pour répertorier, valoriser et résoudre les défis locaux dans toutes les régions de notre Royaume. Signalez, votez et bâtissons l'avenir ensemble.",
    hero_action: "Signaler un Problème Maintenant",
    mission_title: "1. Notre Mission",
    mission_desc: "Mettre en lumière les besoins réels de chaque région (routes, eau, éducation, santé) grâce à des rapports citoyens directs, transparents et géo-localisés.",
    solidarity_title: "2. Solidarité Actrice",
    solidarity_desc: "Défendez les causes de votre région en likant les commentaires les plus constructifs. Cliquez sur le cœur pour liker et faire monter l'alerte !",
    impact_title: "3. Impact Régional",
    impact_desc: "Permettre aux décideurs locaux, associations et citoyens solidaires de filtrer les avis prioritaires pour cibler l'entraide là où elle est cruciale.",
    stats_title: "STATISTIQUES DE PARTICIPATION CITOYENNE",
    stat_reports: "Signalements",
    stat_likes: "Soutiens (Likes)",
    stat_avg_age: "Âge Moyen",
    stat_years: "ans",
    stat_regions: "Régions Couvertes",
    map_section_title: "Carte Géo-Citoyenne du Maroc",
    map_section_desc: "Visualisez le nombre de problèmes signalés par région et cliquez pour agir ou signaler.",
    map_interactive: "Carte Interactive",
    map_density_title: "DENSITÉ DES INCIDENTS",
    map_density_high: "Élevée (ex: Casablanca)",
    map_density_medium: "Moyenne (ex: Drâa-Tafilalet)",
    map_density_low: "Modérée / Émergente",
    map_selected_region: "Région Sélectionnée",
    map_capital_label: "Chef-lieu : ",
    map_reports_preview: "Aperçu des signalements",
    map_no_reports_yet: "Aucun signalement n'a encore été créé dans cette région. Soyez le premier à ajouter votre voix !",
    map_btn_report: "Signaler un problème",
    map_btn_filter: "Filtrer",
    map_explore_title: "Explorez le Maroc",
    map_explore_desc: "Cliquez ou survolez une région sur la carte colorée du Maroc pour voir les signalements actifs ou ajouter votre rapport citoyen.",
    map_mission_badge: "Mission Objectif 2030 :",
    map_mission_text: "Notre but est de donner une voix aux régions à travers une action citoyenne, dynamique et constructive !",
    report_success_title: "Signalement Enregistré !",
    report_success_desc: "Merci pour votre engagement citoyen. Votre problème a été ajouté sur la carte interactive du Maroc et est désormais visible pour tous.",
    report_success_tip: "Vous pouvez maintenant voir votre étiquette circuler dans le défilé pour récolter des likes !",
    report_success_btn_again: "Signaler à nouveau",
    report_success_btn_swipe: "Voir le Défilé des Avis",
    report_new_title: "Nouveau Signalement",
    report_new_desc: "Contribuez à l'amélioration de votre région en partageant de façon constructive un problème du quotidien.",
    report_error_valid_age: "Veuillez saisir un âge valide (entre 6 et 115 ans).",
    report_error_select_region: "Veuillez choisir une région du Maroc.",
    report_error_desc_len: "La description de votre problème doit faire au moins 15 caractères pour être constructive.",
    report_error_invalid_region: "Région invalide sélectionnée.",
    report_error_submit_fail: "Une erreur est survenue lors de l'enregistrement de votre signalement. Veuillez réessayer.",
    report_label_age: "Votre Âge",
    report_placeholder_age: "Ex: 25",
    report_label_region: "Choisissez la Région",
    report_placeholder_region: "-- Sélectionnez une région --",
    report_label_desc: "Description du problème",
    report_placeholder_desc: "Décrivez précisément ce qui ne va pas (ex: pannes fréquentes du réseau d'eau, manque d'éclairage public, transport insuffisant...)",
    report_min_chars: "MIN. 15 CAR.",
    report_tips_title: "💡 Conseil d'utilisation :",
    report_tips_text: "Évitez les insultes ou propos déplacés. Un signalement poli et argumenté a 3 fois plus de chances d'être validé et soutenu par la communauté marocaine.",
    report_btn_submitting: "Enregistrement en cours...",
    report_btn_submit: "Soumettre mon signalement",
    swipe_filter_label: "FILTRER LE DÉFILÉ :",
    swipe_filter_all: "Toutes les régions",
    swipe_no_active_title: "Aucun avis trouvé",
    swipe_no_active_desc: "Il n'y a aucun signalement actif pour cette région. Soyez le premier citoyen à en ajouter un !",
    swipe_end_title: "Vous avez tout vu !",
    swipe_end_desc: "Vous avez parcouru l'ensemble des étiquettes citoyennes pour cette sélection.",
    swipe_btn_restart: "Recommencer",
    swipe_citoyen_age: "Citoyen ({age} ans)",
    swipe_likes_suffix: "Soutiens",
    swipe_double_click_hint: "DOUBLE-CLIQUEZ POUR AIMER ❤️",
    swipe_card_count: "ÉTIQUETTE {index} / {total}",
    swipe_btn_read_next: "Avis lu ?",
    swipe_btn_next: "Suivant",
    lead_badge: "Palmarès des Signalements",
    lead_title: "Les Signalements les plus LIKÉS",
    lead_desc: "Consultez les préoccupations prioritaires plébiscitées par la communauté marocaine.",
    lead_filter_label: "RÉGION :",
    lead_no_reports: "Aucun signalement populaire",
    lead_no_reports_desc: "Il n'y a aucun problème enregistré pour cette région. Prenez l'initiative et signalez le tout premier défi local !",
    lead_champ_impact: "🥇 Champion d'Impact",
    lead_vice_champ: "🥈 Vice-Champion",
    lead_third: "🥉 Troisième Place",
    lead_support: "Soutenez cet avis",
    lead_support_action: "Soutenir",
    action_delete: "Supprimer",
    delete_confirm: "Êtes-vous sûr de vouloir supprimer ce signalement ?",
    loading_text: "Chargement de l'espace citoyen marocain...",
    conn_lost_title: "Connexion au serveur perdue",
    conn_lost_retry: "Réessayer la connexion"
  },
  en: {
    home: "Home",
    report: "Report",
    swipe: "Swipe",
    leaderboard: "Leaderboard",
    report_problem_btn: "Report a Problem",
    brand_title: "OBJECTIVE 2030",
    brand_subtitle: "CITIZEN SPACE",
    footer_update: "UPDATE: A FEW SECONDS AGO",
    footer_terms: "Terms of Service",
    footer_privacy: "Privacy",
    footer_copyright: "© 2026 MOROCCO CITIZEN",
    hero_tag: "The Solidarity Voice of Moroccan Regions",
    hero_title_accent: "OBJECTIVE 2030",
    hero_desc: "A structured, committed citizen platform designed to catalog, highlight, and resolve local challenges across all regions of our Kingdom. Report, vote, and let's build the future together.",
    hero_action: "Report a Problem Now",
    mission_title: "1. Our Mission",
    mission_desc: "Highlight the real needs of each region (roads, water, education, health) through direct, transparent, and geo-located citizen reports.",
    solidarity_title: "2. Active Solidarity",
    solidarity_desc: "Advocate for your region's causes by liking the most constructive comments. Click on the heart to like and raise awareness!",
    impact_title: "3. Regional Impact",
    impact_desc: "Enable local decision-makers, organizations, and supportive citizens to filter high-priority feedback to target help where it's needed most.",
    stats_title: "CITIZEN PARTICIPATION STATISTICS",
    stat_reports: "Reports",
    stat_likes: "Supports (Likes)",
    stat_avg_age: "Average Age",
    stat_years: "years old",
    stat_regions: "Regions Covered",
    map_section_title: "Geo-Citizen Map of Morocco",
    map_section_desc: "View the number of reported problems per region and click to act or report.",
    map_interactive: "Interactive Map",
    map_density_title: "INCIDENT DENSITY",
    map_density_high: "High (e.g., Casablanca)",
    map_density_medium: "Medium (e.g., Drâa-Tafilalet)",
    map_density_low: "Moderate / Emerging",
    map_selected_region: "Selected Region",
    map_capital_label: "Capital: ",
    map_reports_preview: "Reports preview",
    map_no_reports_yet: "No reports have been created in this region yet. Be the first citizen to speak up!",
    map_btn_report: "Report a problem",
    map_btn_filter: "Filter",
    map_explore_title: "Explore Morocco",
    map_explore_desc: "Click or hover over a region on the colorful map of Morocco to view active reports or add your citizen report.",
    map_mission_badge: "Objective 2030 Mission:",
    map_mission_text: "Our goal is to give a voice to the regions through dynamic, constructive, and solidarity-driven citizen action!",
    report_success_title: "Report Registered!",
    report_success_desc: "Thank you for your active citizenship. Your reported problem has been added to the interactive map of Morocco and is now visible to everyone.",
    report_success_tip: "You can now see your report in the Swipe view to collect supports!",
    report_success_btn_again: "Report another issue",
    report_success_btn_swipe: "View Swipe Deck",
    report_new_title: "New Report",
    report_new_desc: "Contribute to the improvement of your region by constructively sharing a daily life challenge.",
    report_error_valid_age: "Please enter a valid age (between 6 and 115 years old).",
    report_error_select_region: "Please select a region of Morocco.",
    report_error_desc_len: "The description of your problem must be at least 15 characters to be constructive.",
    report_error_invalid_region: "Invalid region selected.",
    report_error_submit_fail: "An error occurred while saving your report. Please try again.",
    report_label_age: "Your Age",
    report_placeholder_age: "E.g., 25",
    report_label_region: "Select Region",
    report_placeholder_region: "-- Select a region --",
    report_label_desc: "Description of the problem",
    report_placeholder_desc: "Describe precisely what is wrong (e.g., frequent water shortages, lack of public lighting, insufficient public transit...)",
    report_min_chars: "MIN. 15 CHAR.",
    report_tips_title: "💡 Usage Tip:",
    report_tips_text: "Avoid offensive remarks. A polite and well-argued report is 3 times more likely to be reviewed and supported by the community.",
    report_btn_submitting: "Saving report...",
    report_btn_submit: "Submit my report",
    swipe_filter_label: "FILTER DECK:",
    swipe_filter_all: "All regions",
    swipe_no_active_title: "No reports found",
    swipe_no_active_desc: "There are no active reports for this region. Be the first citizen to add one!",
    swipe_end_title: "You've seen them all!",
    swipe_end_desc: "You have browsed all the citizen reports for this selection.",
    swipe_btn_restart: "Restart",
    swipe_citoyen_age: "Citizen ({age} y/o)",
    swipe_likes_suffix: "Supports",
    swipe_double_click_hint: "DOUBLE-CLICK TO LIKE ❤️",
    swipe_card_count: "REPORT {index} OF {total}",
    swipe_btn_read_next: "Read issue?",
    swipe_btn_next: "Next",
    lead_badge: "Report Leaderboard",
    lead_title: "Most SUPPORTED Reports",
    lead_desc: "Review the priority concerns highlighted and upvoted by the Moroccan community.",
    lead_filter_label: "REGION:",
    lead_no_reports: "No popular reports",
    lead_no_reports_desc: "There are no reports recorded for this region. Take initiative and report the very first local challenge!",
    lead_champ_impact: "🥇 Impact Champion",
    lead_vice_champ: "🥈 Vice-Champion",
    lead_third: "🥉 Third Place",
    lead_support: "Support this report",
    lead_support_action: "Support",
    action_delete: "Delete",
    delete_confirm: "Are you sure you want to delete this report?",
    loading_text: "Loading Moroccan citizen space...",
    conn_lost_title: "Server connection lost",
    conn_lost_retry: "Retry Connection"
  },
  ar: {
    home: "الرئيسية",
    report: "إبلاغ",
    swipe: "المعرض",
    leaderboard: "الأكثر تفاعلاً",
    report_problem_btn: "إبلاغ عن مشكلة",
    brand_title: "هدف 2030",
    brand_subtitle: "فضاء المواطن",
    footer_update: "آخر تحديث: قبل ثوانٍ قليلة",
    footer_terms: "شروط الاستخدام",
    footer_privacy: "سياسة الخصوصية",
    footer_copyright: "© 2026 مواطن مغربي",
    hero_tag: "الصوت التضامني لجهات المغرب",
    hero_title_accent: "هدف 2030",
    hero_desc: "منصة مواطنة، منظمة وملتزمة، مصممة لرصد وإبراز وحل التحديات المحلية في جميع جهات مملكتنا الشريفة. أبلغ، صوّت، ولنبنِ المستقبل معًا.",
    hero_action: "أبلغ عن مشكلة الآن",
    mission_title: "1. مهمتنا",
    mission_desc: "تسليط الضوء على الاحتياجات الحقيقية لكل جهة (طرق، مياه، تعليم، صحة) من خلال تقارير المواطنين المباشرة والشفافة والمحددة جغرافيًا.",
    solidarity_title: "2. التضامن الفاعل",
    solidarity_desc: "دافع عن قضايا جهتك من خلال دعم التعليقات الأكثر بناءً. اضغط على القلب لتأكيد دعمك ورفع مستوى التنبيه!",
    impact_title: "3. الأثر الجهوي",
    impact_desc: "تمكين صناع القرار المحليين، الجمعيات والمواطنين المتضامنين من فرز الآراء ذات الأولوية لتوجيه المساعدات بدقة حيثما تكون بالغة الأهمية.",
    stats_title: "إحصائيات المشاركة المواطنة",
    stat_reports: "البلاغات",
    stat_likes: "الدعم (التفاعلات)",
    stat_avg_age: "متوسط العمر",
    stat_years: "سنة",
    stat_regions: "الجهات المغطاة",
    map_section_title: "الخريطة الجغرافية التفاعلية للمغرب",
    map_section_desc: "شاهد عدد المشاكل المبلغ عنها في كل جهة واضغط للتفاعل أو تقديم بلاغ جديد.",
    map_interactive: "الخريطة التفاعلية",
    map_density_title: "كثافة الحوادث والبلاغات",
    map_density_high: "مرتفعة (مثال: الدار البيضاء)",
    map_density_medium: "متوسطة (مثال: درعة تافيلالت)",
    map_density_low: "معتدلة / ناشئة",
    map_selected_region: "الجهة المحددة",
    map_capital_label: "العاصمة: ",
    map_reports_preview: "معاينة البلاغات",
    map_no_reports_yet: "لم يتم تقديم أي بلاغ في هذه الجهة بعد. كن أول مواطن يرفع صوته!",
    map_btn_report: "أبلغ عن مشكلة هنا",
    map_btn_filter: "تصفية البلاغات",
    map_explore_title: "استكشف خريطة المغرب",
    map_explore_desc: "اضغط أو مرر فوق أي جهة على خريطة المغرب الملونة لمشاهدة البلاغات النشطة أو إضافة بلاغ مواطن جديد.",
    map_mission_badge: "مهمة هدف 2030:",
    map_mission_text: "هدفنا هو إعطاء صوت للجهات من خلال عمل مواطن ديناميكي، بناء وتضامني!",
    report_success_title: "تم تسجيل البلاغ بنجاح!",
    report_success_desc: "شكرًا لمشاركتك المواطنة الفعالة. تمت إضافة المشكلة إلى خريطة المغرب التفاعلية وهي الآن مرئية للجميع.",
    report_success_tip: "يمكنك الآن مشاهدة بطاقتك تدور في المعرض لتلقي دعم وتأكيد المواطنين!",
    report_success_btn_again: "إرسال بلاغ آخر",
    report_success_btn_swipe: "تصفح معرض الآراء",
    report_new_title: "بلاغ مواطن جديد",
    report_new_desc: "ساهم في تحسين وتطوير جهتك من خلال مشاركة مشكلة يومية بطريقة بناءة ومحترمة.",
    report_error_valid_age: "يرجى إدخال عمر صحيح (بين 6 و115 سنة).",
    report_error_select_region: "يرجى اختيار جهة مغربية.",
    report_error_desc_len: "يجب أن لا يقل وصف المشكلة عن 15 حرفًا ليكون الوصف بناءً ومفيدًا.",
    report_error_invalid_region: "الجهة المحددة غير صالحة.",
    report_error_submit_fail: "حدث خطأ أثناء حفظ بلاغك. يرجى المحاولة مرة أخرى.",
    report_label_age: "عمرك",
    report_placeholder_age: "مثال: 25",
    report_label_region: "اختر الجهة المغربية",
    report_placeholder_region: "-- اختر الجهة من القائمة --",
    report_label_desc: "وصف تفصيلي للمشكلة",
    report_placeholder_desc: "صف بالتفصيل المشكلة القائمة (مثال: انقطاع متكرر لشبكة المياه، نقص الإنارة العمومية، قلة وسائل النقل العام...)",
    report_min_chars: "الحد الأدنى 15 حرفًا",
    report_tips_title: "💡 نصيحة للاستخدام:",
    report_tips_text: "تجنب الألفاظ غير اللائقة. البلاغ المهذب والمبرر بشكل جيد تزيد احتمالية مراجعته ودعمه من المجتمع بثلاثة أضعاف.",
    report_btn_submitting: "جاري حفظ بلاغك...",
    report_btn_submit: "إرسال بلاغ المواطن",
    swipe_filter_label: "تصفية المعرض حسب الجهة:",
    swipe_filter_all: "كل الجهات الاثني عشر",
    swipe_no_active_title: "لم يتم العثور على بلاغات",
    swipe_no_active_desc: "لا توجد بلاغات نشطة في هذه الجهة حاليًا. كن أول مواطن يضيف بلاغًا!",
    swipe_end_title: "لقد شاهدت كل شيء!",
    swipe_end_desc: "لقد تصفحت جميع البلاغات المسجلة في هذا القسم.",
    swipe_btn_restart: "إعادة البدء",
    swipe_citoyen_age: "مواطن مغربي ({age} سنة)",
    swipe_likes_suffix: "أصوات تأييد",
    swipe_double_click_hint: "انقر مرتين للإعجاب بالبطاقة وتأييدها ❤️",
    swipe_card_count: "بلاغ {index} من {total}",
    swipe_btn_read_next: "هل قرأت هذا البلاغ؟",
    swipe_btn_next: "البلاغ التالي",
    lead_badge: "قائمة البلاغات الأكثر شعبية",
    lead_title: "البلاغات الأكثر دعمًا وتأييدًا",
    lead_desc: "اطلع على الانشغالات والتحديات ذات الأولوية القصوى بتصويت المجتمع المغربي.",
    lead_filter_label: "الجهة :",
    lead_no_reports: "لا توجد بلاغات شائعة",
    lead_no_reports_desc: "لا توجد أي بلاغات مسجلة في هذه الجهة بعد. بادر وسجل أول تحدٍ محلي الآن!",
    lead_champ_impact: "🥇 بطل التأثير الإيجابي",
    lead_vice_champ: "🥈 وصيف البطل",
    lead_third: "🥉 المركز الثالث",
    lead_support: "تأييد ومساندة هذا البلاغ",
    lead_support_action: "أؤيد هذا",
    action_delete: "حذف",
    delete_confirm: "هل أنت متأكد من رغبتك في حذف هذا البلاغ بشكل نهائي؟",
    loading_text: "جاري تحميل فضاء المواطن المغربي...",
    conn_lost_title: "فقدان الاتصال بالخادم",
    conn_lost_retry: "إعادة محاولة الاتصال"
  }
};

// Seed comments/reports localized translator helper
export const getProblemDescription = (id: string, defaultDesc: string, lang: Language): string => {
  if (!id || !id.startsWith("seed-")) return defaultDesc;
  const index = parseInt(id.replace("seed-", ""), 10);
  if (isNaN(index) || index < 1 || index > 12) return defaultDesc;

  const seedTranslations: Record<Language, string[]> = {
    fr: [
      "Amélioration nécessaire du réseau de bus et du tramway dans la périphérie de Casablanca pour réduire le temps de trajet des étudiants et travailleurs.",
      "Préservation des fontaines historiques et restauration de certaines façades anciennes de la Médina de Fès qui menacent de tomber en ruine.",
      "Mise en place de plus de bacs de tri sélectif et campagnes de sensibilisation au recyclage sur les plages de Tanger et de Martil durant la saison estivale.",
      "Installation d'éclairage public à énergie solaire dans les ruelles excentrées de la Médina de Marrakech pour améliorer la sécurité nocturne.",
      "Création d'espaces de coworking publics et de hubs technologiques abordables pour encourager les jeunes diplômés et auto-entrepreneurs de Salé.",
      "Optimisation de l'irrigation dans les zones agricoles d'Agadir et de Chtouka, avec un besoin urgent d'accélérer l'usage des eaux dessalées.",
      "Création d'incubateurs de projets technologiques et de centres de formation gratuits aux métiers du numérique pour les jeunes chercheurs d'emploi à Oujda.",
      "Difficulté d'accès aux médecins spécialistes dans les oasis isolées près de Tinghir et d'Errachidia. Nécessité d'organiser des caravanes médicales mobiles mensuelles.",
      "Besoin de structurer et d'équiper des coopératives de transformation des produits de la mer à Dakhla pour maximiser les retombées économiques locales.",
      "Rénovation et valorisation du site thermal traditionnel d'Abaynou pour en faire un pôle d'écotourisme et créer des emplois durables dans la région.",
      "Mise en place de systèmes d'arrosage innovants utilisant exclusivement des eaux usées retraitées pour reverdir les espaces de loisirs publics à Laâyoune.",
      "Modernisation des infrastructures d'accueil et balisage sécurisé autour du site touristique d'Ouzoud pour allier forte affluence et sauvegarde écologique."
    ],
    en: [
      "Need for improvement of the bus and tramway network in the outskirts of Casablanca to reduce travel times for students and workers.",
      "Preservation of historic fountains and restoration of some old facades in the Medina of Fez that are at risk of collapsing.",
      "Installation of more selective sorting bins and recycling awareness campaigns on the beaches of Tangier and Martil during the summer season.",
      "Installation of solar-powered public lighting in remote alleys of the Medina of Marrakech to improve safety at night.",
      "Creation of public coworking spaces and affordable tech hubs to encourage young graduates and self-employed entrepreneurs in Salé.",
      "Optimization of irrigation in the agricultural areas of Agadir and Chtouka, with an urgent need to accelerate the use of desalinated water.",
      "Creation of tech project incubators and free digital skills training centers for young job seekers in Oujda.",
      "Difficulty in accessing specialist doctors in isolated oases near Tinghir and Errachidia. Need to organize monthly mobile medical caravans.",
      "Need to structure and equip seafood processing cooperatives in Dakhla to maximize local economic benefits.",
      "Renovation and enhancement of the traditional thermal site of Abaynou to make it an ecotourism hub and create sustainable jobs in the region.",
      "Implementation of innovative watering systems using exclusively treated wastewater to green public leisure spaces in Laayoune.",
      "Modernization of visitor infrastructure and safe trail marking around the tourist site of Ouzoud to balance high attendance and ecological protection."
    ],
    ar: [
      "تحسين شبكة الحافلات والترامواي في ضواحي الدار البيضاء لتقليص مدة تنقل الطلاب والعمال.",
      "الحفاظ على السقايات التاريخية وترميم بعض الواجهات القديمة في المدينة العتيقة لفاس والتي تهدد بالانهيار.",
      "توفير المزيد من حاويات الفرز الانتقائي وحملات توعوية لإعادة التدوير في شواطئ طنجة ومرتيل خلال فصل الصيف.",
      "تثبيت إنارة عمومية بالطاقة الشمسية في الأزقة النائية للمدينة العتيقة بمراكش لتعزيز الأمن ليلاً.",
      "إحداث فضاءات عمل مشتركة عمومية ومراكز تكنولوجية بأسعار مناسبة لتشجيع الخريجين الشباب والمقاولين الذاتيين بسلا.",
      "ترشيد الري في المناطق الفلاحية بأكادير واشتوكة، مع حاجة ملحة لتسريع استخدام المياه المحلاة.",
      "إنشاء حاضنات للمشاريع التكنولوجية ومراكز تكوين مجانية في المهن الرقمية للشباب الباحثين عن عمل بوجدة.",
      "صعوبة الوصول إلى الأطباء الاختصاصيين في الواحات المعزولة قرب تنغير والرشيدية. ضرورة تنظيم قوافل طبية متنقلة شهرياً.",
      "الحاجة إلى هيكلة وتجهيز تعاونيات تثمين منتجات البحر في الداخلة لتعظيم العوائد الاقتصادية المحلية.",
      "تهيئة وتثمين الحامة المعدنية التقليدية أباينو لجعلها قطباً للسياحة البيئية وخلق فرص عمل مستدامة في المنطقة.",
      "اعتماد أنظمة سقي مبتكرة باستخدام مياه الصرف الصحي المعالجة حصرياً لتشجير فضاءات الترفيه العمومية بالعيون.",
      "تحديث البنيات التحتية للاستقبال وعلامات التشوير الآمنة حول موقع شلالات أوزود السياحي للجمع بين التدفق السياحي الكثيف والحفاظ على البيئة."
    ]
  };

  return seedTranslations[lang][index - 1] || defaultDesc;
};
