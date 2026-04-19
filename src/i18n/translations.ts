// Translation types for type safety
export interface Translations {
  nav_features: string;
  nav_how: string;
  nav_security: string;
  nav_cta: string;
  hero_title_new: string;
  hero_app_name: string;
  hero_desc_new: string;
  hero_btn_download: string;
  hero_badge: string;
  hero_title_1: string;
  hero_title_2: string;
  hero_desc: string;
  btn_google_sm: string;
  btn_apple_sm: string;
  feat_1_title: string;
  feat_1_desc: string;
  feat_2_title: string;
  feat_2_desc: string;
  feat_3_title: string;
  feat_3_desc: string;
  feat_4_title: string;
  feat_4_desc: string;
  sec_fraud_badge: string;
  sec_fraud_title: string;
  sec_fraud_desc: string;
  sec_fraud_list_1: string;
  sec_fraud_list_2: string;
  sec_fraud_list_3: string;
  sec_budget_badge: string;
  sec_budget_title: string;
  sec_budget_desc: string;
  sec_budget_link: string;
  how_title: string;
  step_1_title: string;
  step_1_desc: string;
  step_2_title: string;
  step_2_desc: string;
  step_3_title: string;
  step_3_desc: string;
  trust_title: string;
  trust_desc: string;
  trust_badge_1: string;
  trust_badge_2: string;
  trust_badge_3: string;
  cta_title: string;
  cta_desc: string;
  footer_desc: string;
  footer_col_1: string;
  footer_col_2: string;
  footer_link_about: string;
  footer_link_careers: string;
  footer_link_contact: string;
  footer_link_privacy: string;
  footer_link_terms: string;
  footer_link_sec: string;
  nav_security_fraud: string;
  nav_security_budget: string;
  nav_trust: string;
  newsletter_title: string;
  newsletter_desc: string;
  newsletter_placeholder: string;
  newsletter_button: string;
  newsletter_note: string;
  // Privacy Policy Page
  privacy_title: string;
  privacy_intro_title: string;
  privacy_intro_desc: string;
  privacy_collection_title: string;
  privacy_collection_desc: string;
  privacy_collection_item1: string;
  privacy_collection_item2: string;
  privacy_collection_item3: string;
  privacy_collection_item4: string;
  privacy_usage_title: string;
  privacy_usage_desc: string;
  privacy_usage_item1: string;
  privacy_usage_item2: string;
  privacy_usage_item3: string;
  privacy_security_title: string;
  privacy_security_desc: string;
  privacy_third_party_title: string;
  privacy_third_party_desc: string;
  privacy_rights_title: string;
  privacy_rights_desc: string;
  privacy_rights_item1: string;
  privacy_rights_item2: string;
  privacy_rights_item3: string;
  privacy_contact_title: string;
  privacy_contact_desc: string;
  privacy_updated: string;
  // Terms & Conditions Page
  terms_title: string;
  terms_intro_title: string;
  terms_intro_desc: string;
  terms_account_title: string;
  terms_account_desc: string;
  terms_account_item1: string;
  terms_account_item2: string;
  terms_account_item3: string;
  terms_payments_title: string;
  terms_payments_desc: string;
  terms_prohibited_title: string;
  terms_prohibited_desc: string;
  terms_prohibited_item1: string;
  terms_prohibited_item2: string;
  terms_prohibited_item3: string;
  terms_prohibited_item4: string;
  terms_liability_title: string;
  terms_liability_desc: string;
  terms_changes_title: string;
  terms_changes_desc: string;
  terms_contact_title: string;
  terms_contact_desc: string;
  terms_updated: string;

  // Security Page
  security_title: string;
  security_intro_desc: string;
  security_infra_title: string;
  security_infra_desc: string;
  security_infra_item1: string;
  security_infra_item2: string;
  security_infra_item3: string;
  security_data_title: string;
  security_data_desc: string;
  security_data_item1: string;
  security_data_item2: string;
  security_data_item3: string;
  security_auth_title: string;
  security_auth_desc: string;
  security_auth_item1: string;
  security_auth_item2: string;
  security_auth_item3: string;
  security_monitoring_title: string;
  security_monitoring_desc: string;
  security_monitoring_item1: string;
  security_monitoring_item2: string;
  security_monitoring_item3: string;
  security_contact_title: string;
  security_contact_desc: string;
  security_updated: string;
  footer_server_status: string;
  footer_copyright: string;
  back_to_home: string;
  // About Page
  about_title: string;
  about_subtitle: string;
  about_mission_title: string;
  about_mission_desc: string;
  about_team_title: string;
  about_team_desc: string;
  about_contact_title: string;
  about_contact_desc: string;
  contact_email: string;
  contact_phone: string;
  contact_location: string;
  contact_location_uni: string;
  about_card_title: string;
  about_card_subtitle: string;
  about_card_desc: string;
  grad_project: string;

  // App Info Page
  app_info_title: string;
  app_info_hero: string;
  app_comp_title: string;
  app_comp_us: string;
  app_comp_others: string;
  app_comp_instant: string;
  app_comp_ai: string;
  app_comp_budget: string;
  app_comp_encrypt: string;

  // Security Status
  status_page_title: string;
  status_page_desc: string;
  status_operational: string;
  status_degraded: string;
  status_outage: string;
  status_checking: string;
  status_last_updated: string;
  sys_api: string;
  sys_db: string;
  sys_auth: string;
  sys_payment: string;

  // Contact Page
  contact_page_title: string;
  contact_page_desc: string;
  contact_form_title: string;
  contact_form_name: string;
  contact_form_email: string;
  contact_form_subject: string;
  contact_form_msg: string;
  contact_submit: string;
  contact_success: string;
  vuln_report_title: string;
  vuln_report_desc: string;

  // Timeline (About)
  time_title: string;
  time_p1_title: string;
  time_p1_desc: string;
  time_p2_title: string;
  time_p2_desc: string;
  time_p3_title: string;
  time_p3_desc: string;
  time_p4_title: string;
  time_p4_desc: string;
}

export type TranslationKey = keyof Translations;
export type Language = 'en' | 'ar';

export const translations: Record<Language, Translations> = {
  en: {
    nav_features: "Features",
    nav_how: "How it Works",
    nav_security: "Security",
    nav_cta: "Get App",
    hero_title_new: "Say hello to",
    hero_app_name: "InstaShield App",
    hero_desc_new: "Secure your digital assets with industry-leading fraud detection. Stay protected with real-time alerts.",
    hero_btn_download: "Download now it's free",
    hero_badge: "#1 Secure Fintech Solution",
    hero_title_1: "Secure. Smart.",
    hero_title_2: "Instant Payments.",
    hero_desc: "Instant payments, real-time fraud protection, and smart budgeting in one powerful app.",
    btn_google_sm: "Get it on",
    btn_apple_sm: "Download on",
    feat_1_title: "Instant Payments",
    feat_1_desc: "Send and receive money instantly across banks.",
    feat_2_title: "Fraud Detection",
    feat_2_desc: "AI monitoring detects and blocks suspicious activity.",
    feat_3_title: "Smart Budgeting",
    feat_3_desc: "Track spending. Get automated insights and limits.",
    feat_4_title: "Advanced Security",
    feat_4_desc: "Military-grade encryption for your data.",
    sec_fraud_badge: "Real-Time Protection",
    sec_fraud_title: "Stop Fraud Before It Happens",
    sec_fraud_desc: "Our AI monitors transaction patterns to instantly freeze unauthorized attempts, keeping your money safe.",
    sec_fraud_list_1: "24/7 Automated Monitoring",
    sec_fraud_list_2: "Instant Freeze capability",
    sec_fraud_list_3: "Biometric Verification",
    sec_budget_badge: "Smart Budgeting",
    sec_budget_title: "Master Your Finances",
    sec_budget_desc: "Visualize your spending. Set monthly limits, track subscriptions, and get insights to save more.",
    sec_budget_link: "Explore Budget Features",
    how_title: "Start in 3 Simple Steps",
    step_1_title: "1. Download & Verify",
    step_1_desc: "Get the app and verify your identity in seconds.",
    step_2_title: "2. Link Accounts",
    step_2_desc: "Connect your bank accounts securely.",
    step_3_title: "3. Transact Instantly",
    step_3_desc: "Send money, pay bills, and track expenses.",
    trust_title: "Unbreakable Security",
    trust_desc: "End-to-End Encryption for all transactions. Industry-leading protection against scams.",
    trust_badge_1: "AES-256 Encryption",
    trust_badge_2: "Biometric Login",
    trust_badge_3: "Global Compliance",
    cta_title: "Ready to Secure Your Money?",
    cta_desc: "Download InstaShield and experience secure, instant payments.",
    footer_desc: "The safest way to pay, track, and manage your money.",
    footer_col_1: "Company",
    footer_col_2: "Legal",
    footer_link_about: "About Us",
    footer_link_careers: "Careers",
    footer_link_contact: "Contact",
    footer_link_privacy: "Privacy Policy",
    footer_link_terms: "Terms & Conditions",
    footer_link_sec: "Security",
    nav_security_fraud: "Fraud Monitoring",
    nav_security_budget: "Smart Budgeting",
    nav_trust: "Trust & Safety",
    newsletter_title: "Stay Ahead of Threats",
    newsletter_desc: "Join our newsletter to receive the latest security updates, fraud prevention tips, and product news directly to your inbox.",
    newsletter_placeholder: "Enter your email address",
    newsletter_button: "Subscribe",
    newsletter_note: "We respect your privacy. No spam, ever.",
    footer_copyright: "© 2026 InstaShield Inc. All rights reserved.",
    // Privacy Policy
    privacy_title: "Privacy Policy",
    privacy_intro_title: "Introduction",
    privacy_intro_desc: "At InstaShield, your privacy is our priority. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you use our mobile application and services.",
    privacy_collection_title: "Information We Collect",
    privacy_collection_desc: "We collect information that you provide directly to us, including:",
    privacy_collection_item1: "Personal identification information (Name, email address, phone number)",
    privacy_collection_item2: "Financial information (Bank account details, transaction history)",
    privacy_collection_item3: "Device information (IP address, device type, operating system)",
    privacy_collection_item4: "Usage data (App interactions, features used, time spent)",
    privacy_usage_title: "How We Use Your Information",
    privacy_usage_desc: "We use the information we collect to:",
    privacy_usage_item1: "Provide, maintain, and improve our services",
    privacy_usage_item2: "Process transactions and send related information",
    privacy_usage_item3: "Detect, prevent, and address fraud and security issues",
    privacy_security_title: "Data Security",
    privacy_security_desc: "We implement industry-standard security measures including AES-256 encryption, biometric authentication, and regular security audits to protect your personal information. However, no method of transmission over the Internet is 100% secure.",
    privacy_third_party_title: "Third-Party Services",
    privacy_third_party_desc: "We may share your information with trusted third-party service providers who assist us in operating our application, conducting our business, or servicing you. These parties are obligated to keep your information confidential.",
    privacy_rights_title: "Your Rights",
    privacy_rights_desc: "You have the right to:",
    privacy_rights_item1: "Access and receive a copy of your personal data",
    privacy_rights_item2: "Request correction of inaccurate or incomplete data",
    privacy_rights_item3: "Request deletion of your personal data",
    privacy_contact_title: "Contact Us",
    privacy_contact_desc: "If you have any questions about this Privacy Policy, please contact us at privacy@instashield.com",
    privacy_updated: "Last updated: January 2026",
    // Terms & Conditions
    terms_title: "Terms & Conditions",
    terms_intro_title: "Agreement to Terms",
    terms_intro_desc: "By accessing and using InstaShield, you agree to be bound by these Terms and Conditions. If you disagree with any part of these terms, you may not access the service.",
    terms_account_title: "Account Terms",
    terms_account_desc: "When you create an account with us, you must provide accurate and complete information. You are responsible for:",
    terms_account_item1: "Maintaining the security of your account and password",
    terms_account_item2: "All activities that occur under your account",
    terms_account_item3: "Notifying us immediately of any unauthorized use",
    terms_payments_title: "Payments and Transactions",
    terms_payments_desc: "All financial transactions processed through InstaShield are subject to verification and fraud detection. We reserve the right to refuse or cancel any transaction that we believe violates these terms or poses a security risk.",
    terms_prohibited_title: "Prohibited Activities",
    terms_prohibited_desc: "You agree not to engage in any of the following prohibited activities:",
    terms_prohibited_item1: "Using the service for any illegal purpose or in violation of any laws",
    terms_prohibited_item2: "Attempting to bypass our security measures or interfere with the service",
    terms_prohibited_item3: "Engaging in fraudulent activities or money laundering",
    terms_prohibited_item4: "Sharing your account credentials with unauthorized parties",
    terms_liability_title: "Limitation of Liability",
    terms_liability_desc: "InstaShield shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use the service.",
    terms_changes_title: "Changes to Terms",
    terms_changes_desc: "We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms and Conditions on this page and updating the 'Last updated' date.",
    terms_contact_title: "Contact Information",
    terms_contact_desc: "For questions about these Terms and Conditions, please contact us at legal@instashield.com",
    terms_updated: "Last updated: January 2026",
    // Security Page
    security_title: "Security",
    security_intro_desc: "We use defense-in-depth strategies to protect your data and money. Here is how we secure our infrastructure.",
    security_infra_title: "Infrastructure Security",
    security_infra_desc: "Our systems run on world-class secure cloud infrastructure.",
    security_infra_item1: "Multi-Region Redundancy",
    security_infra_item2: "DDoS Protection",
    security_infra_item3: "VPC Isolation",
    security_data_title: "Data Protection",
    security_data_desc: "Your data is encrypted at rest and in transit.",
    security_data_item1: "AES-256 Encryption",
    security_data_item2: "TLS 1.3 for all traffic",
    security_data_item3: "Key Management Service (KMS)",
    security_auth_title: "Authentication",
    security_auth_desc: "We ensure only you can access your account.",
    security_auth_item1: "Multi-Factor Authentication (MFA)",
    security_auth_item2: "Biometric Login support",
    security_auth_item3: "Device Binding",
    security_monitoring_title: "Monitoring & Auditing",
    security_monitoring_desc: "We watch 24/7 for any suspicious activity.",
    security_monitoring_item1: "Real-time Threat Detection",
    security_monitoring_item2: "Automated Security Audits",
    security_monitoring_item3: "Bug Bounty Program",
    security_contact_title: "Report a Vulnerability",
    security_contact_desc: "Found a security issue? Let us know immediately.",
    security_updated: "Last updated: January 2026",
    footer_server_status: "Server Status: All services working",
    back_to_home: "Back to Home",
    // About Page
    about_title: "About Us",
    about_subtitle: "Building the future of secure finance, one line of code at a time.",
    about_mission_title: "Our Mission",
    about_mission_desc: "InstaShield is a graduation project built with a passion for security and fintech innovation. Our goal is to provide a seamless, secure, and intelligent banking experience that protects users from fraud while empowering them to manage their finances effectively.",
    about_team_title: "Meet the Team",
    about_team_desc: "A dedicated team of 10 students from the Faculty of Computers and Information, Mansoura University.",
    about_contact_title: "Get in Touch",
    about_contact_desc: "We'd love to hear from you. Here's how you can reach us.",
    contact_email: "Email Address",
    contact_phone: "Phone Number",
    contact_location: "Location",
    contact_location_uni: "Faculty of Computers and Information, Mansoura University",
    about_card_title: "InstaShield",
    about_card_subtitle: "Secure. Smart. Instant.",
    about_card_desc: "Our application is designed to revolutionize the way you handle digital transactions. With integrated fraud detection, real-time analytics, and user-friendly budgeting tools, we provide a fortress for your finances. Prioritizing security without compromising on speed or experience.",
    grad_project: "Graduation Project 2026",

    // App Info
    app_info_title: "The All-in-One Fintech Solution",
    app_info_hero: "Experience the future of banking with InstaShield. Seamless payments, intelligent security, and powerful budgeting tools.",
    app_comp_title: "Why Choose InstaShield?",
    app_comp_us: "InstaShield",
    app_comp_others: "Traditional Apps",
    app_comp_instant: "Instant Payment Settlement",
    app_comp_ai: "AI-Powered Fraud Detection",
    app_comp_budget: "Smart Budgeting & Analytics",
    app_comp_encrypt: "Quantum-Ready Encryption",

    // Status
    status_page_title: "System Status",
    status_page_desc: "Real-time monitoring of our core services and infrastructure.",
    status_operational: "Operational",
    status_degraded: "Degraded Performance",
    status_outage: "Major Outage",
    status_checking: "Checking status...",
    status_last_updated: "Last updated",
    sys_api: "Core API",
    sys_db: "Database Clusters",
    sys_auth: "Authentication Services",
    sys_payment: "Payment Gateway",

    // Contact
    contact_page_title: "Get in Touch",
    contact_page_desc: "Have a question or need support? We are here to help.",
    contact_form_title: "Send us a message",
    contact_form_name: "Full Name",
    contact_form_email: "Email Address",
    contact_form_subject: "Subject",
    contact_form_msg: "Message",
    contact_submit: "Send Message",
    contact_success: "Message sent successfully!",
    vuln_report_title: "Report a Vulnerability",
    vuln_report_desc: "Found a security issue? Please report it to our security team immediately.",

    // Timeline
    time_title: "Our Journey",
    time_p1_title: "Q1 2025 - Inception",
    time_p1_desc: "Project ideation and team formation at Mansoura University.",
    time_p2_title: "Q3 2025 - Prototype",
    time_p2_desc: "Initial MVP development and core security architecture design.",
    time_p3_title: "Q1 2026 - Beta Launch",
    time_p3_desc: "Closed beta testing with 500+ students and faculty members.",
    time_p4_title: "Q2 2026 - Official Release",
    time_p4_desc: "Public launch of InstaShield v1.0.",
  },
  ar: {
    nav_features: "المميزات",
    nav_how: "كيف يعمل",
    nav_security: "الأمان",
    nav_cta: "حمل التطبيق",
    hero_title_new: "مرحبا بك في",
    hero_app_name: "تطبيق InstaShield",
    hero_desc_new: "احمِ أصولك الرقمية بأحدث تقنيات كشف الاحتيال. ابق آمناً مع تنبيهات فورية وحماية ذكية.",
    hero_btn_download: "حمل التطبيق الآن مجاناً",
    hero_badge: "#1 الحل المالي الأكثر أماناً",
    hero_title_1: "آمن. ذكي.",
    hero_title_2: "مدفوعات فورية.",
    hero_desc: "مدفوعات فورية، حماية من الاحتيال في الوقت الفعلي، وميزانية ذكية في تطبيق واحد قوي. سلامتك المالية هي أولويتنا.",
    btn_google_sm: "احصل عليه من",
    btn_apple_sm: "حمله من",
    feat_1_title: "مدفوعات فورية",
    feat_1_desc: "أرسل واستقبل الأموال فوراً عبر البنوك دون أي تأخير.",
    feat_2_title: "كشف الاحتيال",
    feat_2_desc: "نظام ذكاء اصطناعي يراقب ويحظر الأنشطة المشبوهة في الوقت الفعلي.",
    feat_3_title: "ميزانية ذكية",
    feat_3_desc: "تتبع كل قرش. احصل على رؤى تلقائية وحدود للإنفاق.",
    feat_4_title: "أمان متقدم",
    feat_4_desc: "تشفير عسكري لبياناتك وحماية محفظتك.",
    sec_fraud_badge: "حماية في الوقت الفعلي",
    sec_fraud_title: "أوقف الاحتيال قبل حدوثه",
    sec_fraud_desc: "InstaShield لا ينبهك فقط؛ بل يتصرف. يراقب ذكاؤنا الاصطناعي أنماط المعاملات باستمرار لتجميد المحاولات غير المصرح بها فوراً، مما يبقي أموالك في مكانها الصحيح - معك.",
    sec_fraud_list_1: "مراقبة آلية 24/7",
    sec_fraud_list_2: "خاصية التجميد الفوري",
    sec_fraud_list_3: "التحقق البيومتري",
    sec_budget_badge: "ميزانية ذكية",
    sec_budget_title: "تحكم في أموالك",
    sec_budget_desc: "تصور إنفاقك بشكل لم يسبق له مثيل. ضع حدوداً شهرية للفئات، وتتبع الاشتراكات، واحصل على رؤى تساعدك على التوفير أكثر كل شهر.",
    sec_budget_link: "اكتشف ميزات الميزانية",
    how_title: "ابدأ في 3 خطوات بسيطة",
    step_1_title: "1. حمل وتحقق",
    step_1_desc: "احصل على التطبيق وتحقق من هويتك في ثوانٍ باستخدام فحص الهوية الآمن.",
    step_2_title: "2. اربط الحسابات",
    step_2_desc: "اربط حساباتك البنكية بأمان للبدء في إدارة الأموال في مكان واحد.",
    step_3_title: "3. حول فوراً",
    step_3_desc: "أرسل الأموال، ادفع الفواتير، وتتبع النفقات براحة بال تامة.",
    trust_title: "أمان لا يُخترق",
    trust_desc: "ثقتك هي عملتنا. نستخدم التشفير من طرف إلى طرف (E2EE) لجميع المعاملات. نحميك من الاحتيال والمعاملات غير المصرح بها بضمان رائد في المجال.",
    trust_badge_1: "تشفير AES-256",
    trust_badge_2: "دخول بيومتري",
    trust_badge_3: "امتثال عالمي",
    cta_title: "مستعد لتأمين أموالك؟",
    cta_desc: "حمل InstaShield اليوم وجرب مستقبل المدفوعات الآمنة والفورية.",
    footer_desc: "الطريقة الأكثر أماناً للدفع، التتبع، وإدارة أموالك. موثوق به من قبل الملايين عالمياً.",
    footer_col_1: "الشركة",
    footer_col_2: "قانوني",
    footer_link_about: "من نحن",
    footer_link_careers: "الوظائف",
    footer_link_contact: "اتصل بنا",
    footer_link_privacy: "سياسة الخصوصية",
    footer_link_terms: "الشروط والأحكام",
    footer_link_sec: "الأمان",
    nav_security_fraud: "مراقبة الاحتيال",
    nav_security_budget: "الميزانية الذكية",
    nav_trust: "الثقة والأمان",
    newsletter_title: "كن سباقاً في الحماية",
    newsletter_desc: "اشترك في نشرتنا الإخبارية لتصلك أحدث تحديثات الأمان، نصائح الوقاية من الاحتيال، وأخبار المنتج مباشرة إلى بريدك الوارد.",
    newsletter_placeholder: "أدخل بريدك الإلكتروني",
    newsletter_button: "اشترك الآن",
    newsletter_note: "نحن نحترم خصوصيتك. لا نرسل رسائل مزعجة أبداً.",
    footer_copyright: "© 2026 InstaShield Inc. جميع الحقوق محفوظة.",
    // Privacy Policy
    privacy_title: "سياسة الخصوصية",
    privacy_intro_title: "مقدمة",
    privacy_intro_desc: "في InstaShield، خصوصيتك هي أولويتنا. توضح سياسة الخصوصية هذه كيفية جمع واستخدام والإفصاح عن معلوماتك وحمايتها عند استخدام تطبيقنا وخدماتنا.",
    privacy_collection_title: "المعلومات التي نجمعها",
    privacy_collection_desc: "نقوم بجمع المعلومات التي تقدمها لنا مباشرة، بما في ذلك:",
    privacy_collection_item1: "معلومات التعريف الشخصية (الاسم، عنوان البريد الإلكتروني، رقم الهاتف)",
    privacy_collection_item2: "المعلومات المالية (تفاصيل الحساب البنكي، سجل المعاملات)",
    privacy_collection_item3: "معلومات الجهاز (عنوان IP، نوع الجهاز، نظام التشغيل)",
    privacy_collection_item4: "بيانات الاستخدام (تفاعلات التطبيق، الميزات المستخدمة، الوقت المستغرق)",
    privacy_usage_title: "كيف نستخدم معلوماتك",
    privacy_usage_desc: "نستخدم المعلومات التي نجمعها من أجل:",
    privacy_usage_item1: "توفير خدماتنا والحفاظ عليها وتحسينها",
    privacy_usage_item2: "معالجة المعاملات وإرسال المعلومات ذات الصلة",
    privacy_usage_item3: "اكتشاف ومنع ومعالجة مشكلات الاحتيال والأمان",
    privacy_security_title: "أمان البيانات",
    privacy_security_desc: "نطبق إجراءات أمان قياسية في الصناعة بما في ذلك تشفير AES-256، والمصادقة البيومترية، وعمليات التدقيق الأمني المنتظمة لحماية معلوماتك الشخصية. ومع ذلك، لا توجد طريقة نقل عبر الإنترنت آمنة بنسبة 100٪.",
    privacy_third_party_title: "خدمات الطرف الثالث",
    privacy_third_party_desc: "قد نشارك معلوماتك مع مزودي خدمات طرف ثالث موثوق بهم يساعدوننا في تشغيل تطبيقنا وإدارة أعمالنا أو خدمتك. هذه الأطراف ملزمة بالحفاظ على سرية معلوماتك.",
    privacy_rights_title: "حقوقك",
    privacy_rights_desc: "لديك الحق في:",
    privacy_rights_item1: "الوصول إلى بياناتك الشخصية والحصول على نسخة منها",
    privacy_rights_item2: "طلب تصحيح البيانات غير الدقيقة أو غير الكاملة",
    privacy_rights_item3: "طلب حذف بياناتك الشخصية",
    privacy_contact_title: "اتصل بنا",
    privacy_contact_desc: "إذا كان لديك أي أسئلة حول سياسة الخصوصية هذه، يرجى الاتصال بنا على privacy@instashield.com",
    privacy_updated: "آخر تحديث: يناير 2026",
    // Terms & Conditions
    terms_title: "الشروط والأحكام",
    terms_intro_title: "الموافقة على الشروط",
    terms_intro_desc: "بالوصول إلى InstaShield واستخدامه، فإنك توافق على الالتزام بهذه الشروط والأحكام. إذا كنت لا توافق على أي جزء من هذه الشروط، فلا يجوز لك الوصول إلى الخدمة.",
    terms_account_title: "شروط الحساب",
    terms_account_desc: "عند إنشاء حساب معنا، يجب عليك تقديم معلومات دقيقة وكاملة. أنت مسؤول عن:",
    terms_account_item1: "الحفاظ على أمان حسابك وكلمة المرور الخاصة بك",
    terms_account_item2: "جميع الأنشطة التي تحدث تحت حسابك",
    terms_account_item3: "إخطارنا فوراً بأي استخدام غير مصرح به",
    terms_payments_title: "المدفوعات والمعاملات",
    terms_payments_desc: "جميع المعاملات المالية التي تتم معالجتها من خلال InstaShield تخضع للتحقق والكشف عن الاحتيال. نحتفظ بالحق في رفض أو إلغاء أي معاملة نعتقد أنها تنتهك هذه الشروط أو تشكل خطراً أمنياً.",
    terms_prohibited_title: "الأنشطة المحظورة",
    terms_prohibited_desc: "توافق على عدم الانخراط في أي من الأنشطة المحظورة التالية:",
    terms_prohibited_item1: "استخدام الخدمة لأي غرض غير قانوني أو بما يخالف أي قوانين",
    terms_prohibited_item2: "محاولة تجاوز تدابيرنا الأمنية أو التدخل في الخدمة",
    terms_prohibited_item3: "الانخراط في أنشطة احتيالية أو غسل الأموال",
    terms_prohibited_item4: "مشاركة بيانات اعتماد حسابك مع أطراف غير مصرح لها",
    terms_liability_title: "حدود المسؤولية",
    terms_liability_desc: "لن تكون InstaShield مسؤولة عن أي أضرار غير مباشرة أو عرضية أو خاصة أو تبعية أو عقابية ناتجة عن استخدامك أو عدم قدرتك على استخدام الخدمة.",
    terms_changes_title: "التغييرات على الشروط",
    terms_changes_desc: "نحتفظ بالحق في تعديل هذه الشروط في أي وقت. سنخطرك بأي تغييرات عن طريق نشر الشروط والأحكام الجديدة على هذه الصفحة وتحديث تاريخ 'آخر تحديث'.",
    terms_contact_title: "معلومات الاتصال",
    terms_contact_desc: "للأسئلة حول هذه الشروط والأحكام، يرجى الاتصال بنا على legal@instashield.com",
    terms_updated: "آخر تحديث: يناير 2026",
    // Security Page
    security_title: "الأمان",
    security_intro_desc: "نستخدم استراتيجيات دفاع متعمقة لحماية بياناتك وأموالك. إليك كيف نؤمن بنيتنا التحتية.",
    security_infra_title: "أمان البنية التحتية",
    security_infra_desc: "تعمل أنظمتنا على بنية تحتية سحابية آمنة ذات مستوى عالمي.",
    security_infra_item1: "تكرار متعدد المناطق",
    security_infra_item2: "حماية من هجمات DDoS",
    security_infra_item3: "عزل الشبكة الخاصة الافتراضية (VPC)",
    security_data_title: "حماية البيانات",
    security_data_desc: "يتم تشفير بياناتك أثناء الراحة وأثناء النقل.",
    security_data_item1: "تشفير AES-256",
    security_data_item2: "TLS 1.3 لجميع الاتصالات",
    security_data_item3: "خدمة إدارة المفاتيح (KMS)",
    security_auth_title: "المصادقة",
    security_auth_desc: "نضمن أنك الوحيد الذي يمكنه الوصول إلى حسابك.",
    security_auth_item1: "المصادقة متعددة العوامل (MFA)",
    security_auth_item2: "دعم الدخول البيومتري",
    security_auth_item3: "ربط الجهاز",
    security_monitoring_title: "المراقبة والتدقيق",
    security_monitoring_desc: "نراقب على مدار الساعة طوال أيام الأسبوع لأي نشاط مشبوه.",
    security_monitoring_item1: "الكشف عن التهديدات في الوقت الحقيقي",
    security_monitoring_item2: "تدقيقات أمنية آلية",
    security_monitoring_item3: "برنامج مكافأة الثغرات",
    security_contact_title: "الإبلاغ عن ثغرة أمنية",
    security_contact_desc: "وجدت مشكلة أمنية؟ أخبرنا فوراً.",
    security_updated: "آخر تحديث: يناير 2026",
    footer_server_status: "حالة السيرفر: جميع الخدمات تعمل",
    back_to_home: "العودة للرئيسية",
    // About Page
    about_title: "من نحن",
    about_subtitle: "نبني مستقبل التمويل الآمن، سطرًا تلو الآخر.",
    about_mission_title: "مهمتنا",
    about_mission_desc: "تطبيق InstaShield هو مشروع تخرج تم بناؤه بشغف للأمن والابتكار في التكنولوجيا المالية. هدفنا هو توفير تجربة مصرفية سلسة وآمنة وذكية تحمي المستخدمين من الاحتيال وتمكنهم من إدارة شؤونهم المالية بفعالية.",
    about_team_title: "فريق العمل",
    about_team_desc: "فريق مخصص من 10 طلاب من كلية الحاسبات والمعلومات، جامعة المنصورة.",
    about_contact_title: "اتصل بنا",
    about_contact_desc: "نود أن نسمع منك. إليك كيف يمكنك الوصول إلينا.",
    contact_email: "البريد الإلكتروني",
    contact_phone: "رقم الهاتف",
    contact_location: "الموقع",
    contact_location_uni: "كلية الحاسبات والمعلومات، جامعة المنصورة",
    about_card_title: "InstaShield",
    about_card_subtitle: "آمن. ذكي. فوري.",
    about_card_desc: "تم تصميم تطبيقنا لإحداث ثورة في طريقة تعاملك مع المعاملات الرقمية. مع الكشف المتكامل عن الاحتيال، والتحليلات في الوقت الفعلي، وأدوات الميزانية سهلة الاستخدام، نوفر حصناً لأموالك. نعطي الأولوية للأمان دون المساومة على السرعة أو التجربة.",
    grad_project: "مشروع تخرج 2026",

    // App Info
    app_info_title: "الحل المالي الشامل",
    app_info_hero: "جرب مستقبل العملات المصرفية مع InstaShield. مدفوعات سلسة، أمان ذكي، وأدوات ميزانية قوية.",
    app_comp_title: "لماذا تختار InstaShield؟",
    app_comp_us: "InstaShield",
    app_comp_others: "التطبيقات التقليدية",
    app_comp_instant: "تسوية المدفوعات فورياً",
    app_comp_ai: "كشف الاحتيال بالذكاء الاصطناعي",
    app_comp_budget: "ميزانية ذكية وتحليلات",
    app_comp_encrypt: "تشفير جاهز للمستقبل",

    // Status
    status_page_title: "حالة النظام",
    status_page_desc: "مراقبة في الوقت الفعلي لخدماتنا الأساسية وبنيتنا التحتية.",
    status_operational: "يعمل بكفاءة",
    status_degraded: "أداء منخفض",
    status_outage: "توقف كلي",
    status_checking: "جاري التحقق...",
    status_last_updated: "آخر تحديث",
    sys_api: "واجهة برمجة التطبيقات (API)",
    sys_db: "قواعد البيانات",
    sys_auth: "خدمات المصادقة",
    sys_payment: "بوابة الدفع",

    // Contact
    contact_page_title: "تواصل معنا",
    contact_page_desc: "لديك سؤال أو تحتاج إلى دعم؟ نحن هنا للمساعدة.",
    contact_form_title: "أرسل لنا رسالة",
    contact_form_name: "الاسم الكامل",
    contact_form_email: "البريد الإلكتروني",
    contact_form_subject: "الموضوع",
    contact_form_msg: "الرسالة",
    contact_submit: "إرسال الرسالة",
    contact_success: "تم إرسال الرسالة بنجاح!",
    vuln_report_title: "الإبلاغ عن ثغرة",
    vuln_report_desc: "وجدت مشكلة أمنية؟ يرجى إبلاغ فريقنا الأمني فوراً.",

    // Timeline
    time_title: "رحلتنا",
    time_p1_title: "الربع الأول 2025 - البداية",
    time_p1_desc: "تكوين الفريق وبدء الفكرة في جامعة المنصورة.",
    time_p2_title: "الربع الثالث 2025 - النموذج الأولي",
    time_p2_desc: "تطوير النسخة التجريبية وتصميم هيكل الأمان الأساسي.",
    time_p3_title: "الربع الأول 2026 - إطلاق البيتا",
    time_p3_desc: "اختبار مغلق مع أكثر من 500 طالب وعضو هيئة تدريس.",
    time_p4_title: "الربع الثاني 2026 - الإطلاق الرسمي",
    time_p4_desc: "الإطلاق العام لإصدار InstaShield v1.0.",
  }
};
