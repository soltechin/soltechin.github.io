/* ==========================================================================
   soltechin — Mobile Apps & Games
   Theme Switcher (Dark/Light), Multi-language (TR/EN), Category Filter & UI
   ========================================================================== */

const translations = {
  tr: {
    "nav.apps": "Uygulamalar & Oyunlar",
    "nav.about": "Hakkımızda",
    "nav.reviews": "Yorumlar",
    "nav.blog": "Haberler",
    "nav.faq": "SSS",
    "nav.contact": "İletişim",
    "nav.beta": "Kapalı Test",
    "hero.badge": "MOBİL UYGULAMA & OYUN STÜDYOSU",
    "hero.title.1": "Hayatı Kolaylaştıran ",
    "hero.title.gradient": "Mobil Uygulamalar",
    "hero.title.2": " ve Yeni Nesil Oyunlar",
    "hero.desc": "soltechin olarak günlük yaşamı pratikleştiren araçlar, huzur veren yaşam tarzı uygulamaları ve keyifli mobil oyunlar geliştiriyoruz.",
    "hero.cta.explore": "Uygulamaları Keşfet",
    "hero.cta.beta": "Testçi Olmak İstiyorum",
    "hero.cta.contact": "Bizimle İletişime Geçin",
    "beta.banner.badge": "KAPALI TEST PROGRAMI",
    "beta.banner.title": "Yeni Uygulama ve Oyunlarımızı İlk Siz Deneyin!",
    "beta.banner.desc": "Google Play Kapalı Test ve Apple TestFlight ekibimize katılarak geliştirme sürecindeki ürünlerimize erken erişim sağlayın.",
    "beta.banner.btn": "Testçi Olmak İstiyorum →",
    "hero.stat.1": "Aktif Kategori",
    "hero.stat.2": "Platform Desteği",
    "hero.pill": "Google Play & App Store'da Canlı",
    "apps.badge": "UYGULAMALARIMIZ",
    "apps.title": "Uygulamalarımız ve Oyunlarımız",
    "apps.subtitle": "Her biri özenle geliştirilmiş yüksek performanslı mobil ürünlerimiz, mağaza bağlantıları ve şeffaf gizlilik politikaları.",
    "apps.tab.all": "Tümü",
    "apps.tab.utilities": "Araçlar",
    "apps.tab.lifestyle": "Yaşam Tarzı",
    "apps.tab.games": "Oyunlar",
    "app.dialpad.tag": "Araçlar • Android",
    "app.dialpad.cat": "Araçlar",
    "app.dialpad.desc": "Hızlı T9 rehber arama, akıllı numara çevirici, özelleştirilebilir tuş takımı ve gelişmiş çağrı yönetimi sunan modern telefon ve rehber uygulaması.",
    "app.dialpad.f1": "Akıllı T9 Arama",
    "app.dialpad.f2": "Hızlı Arama",
    "app.dialpad.f3": "Tema Desteği",
    "app.dialpad.f4": "Android'e Özel",
    "app.dialpad.beta_sub": "GOOGLE PLAY",
    "app.dialpad.beta_main": "Google Play",
    "app.dialpad.details_sub": "ÖZEL SAYFA",
    "app.dialpad.details_main": "Uygulama Tanıtımı →",
    "app.dialpad.badge": "Sadece Android",
    "app.tespih.cat": "Yaşam Tarzı",
    "app.tespih.desc": "Gerçekçi titreşim hissi, ses efektleri, günlük zikir hedefleri ve istatistik takibi sunan modern dijital tespih ve zikirmatik uygulaması.",
    "app.tespih.f1": "Gerçekçi Titreşim & Ses",
    "app.tespih.f2": "Zikir Listesi & Hedefler",
    "app.tespih.f3": "Karanlık Mod",
    "app.tespih.f4": "Çoklu Dil Desteği",
    "app.tespih.beta_sub": "APPLE TESTFLIGHT",
    "app.tespih.beta_main": "iOS Kapalı Test →",
    "app.tespih.badge": "Android & iOS",
    "app.badge.get_it_on": "GOOGLE PLAY",
    "app.badge.app_store": "APP STORE",
    "app.btn.playstore": "Google Play",
    "app.btn.appstore": "App Store",
    "app.btn.soon": "Çok Yakında!",
    "app.link.details": "Uygulama Sayfası",
    "app.link.privacy": "Gizlilik Politikası",
    "app.link.terms": "Hizmet Şartları",
    "about.badge": "HAKKIMIZDA",
    "about.title": "soltechin: Bağımsız Mobil Stüdyo",
    "about.p1": "soltechin, kullanıcı deneyimini merkeze alan bağımsız bir mobil uygulama ve oyun geliştirme stüdyosudur. Amacımız karmaşadan uzak, sade ve güvenilir mobil ürünler sunmaktır.",
    "about.h2.title": "Şeffaf Gizlilik",
    "about.h2.desc": "Her uygulama için ayrı ve erişilebilir Gizlilik Politikası sayfası.",
    "about.b1.title": "Sade ve Kullanıcı Dostu",
    "about.b1.desc": "Gereksiz karmaşıklıktan uzak, doğrudan amaca odaklanan arayüzler.",
    "about.b2.title": "Hafif ve Performanslı",
    "about.b2.desc": "Cihaz kaynaklarını yormayan, akıcı çalışan mimari yapı.",
    "about.b3.title": "Gizlilik Önceliği",
    "about.b3.desc": "Geliştirici sunucularında kullanıcı hesabı tutulmaz; temel veriler cihaz içinde işlenir (harici reklam/harita servisleri Gizlilik Politikalarında şeffafça açıklanır).",
    "about.b4.title": "Sürekli Gelişim",
    "about.b4.desc": "Kullanıcı geri bildirimleriyle şekillenen ve güncellenen ürünler.",
    "reviews.badge": "KULLANICI GERİ BİLDİRİMLERİ",
    "reviews.title": "Daha çok yeniyiz, yorumlarınızı bekleriz!",
    "reviews.subtitle": "Uygulamalarımızı ve oyunlarımızı sizlerin geri bildirimleriyle şekillendiriyoruz. Deneyimlerinizi, önerilerinizi veya hata bildirimlerinizi bizimle paylaşarak gelişimimize katkıda bulunabilirsiniz.",
    "reviews.cta.feedback": "💬 Yorum / Geri Bildirim Gönder",
    "reviews.cta.beta": "🧪 Kapalı Test Ekibine Katıl",
    "blog.badge": "DUYURULAR & HABERLER",
    "blog.title": "Stüdyodan Son Gelişmeler",
    "blog.b1.date": "Aralık 2026 • Yayında! Google Play",
    "blog.b1.title": "Dialpad T9 Plus Resmi Olarak Google Play Store'da Yayında!",
    "blog.b1.desc": "Kapalı test sürecini başarıyla tamamlayan Dialpad T9 Plus; hızlı T9 rehber arama, çift SIM yönetimi, yerleşik çağrı ekranı ve yerel spam engelleme özellikleriyle şimdi Google Play'de!",
    "blog.b2.date": "Kasım 2026 • Yayında! iOS & Apple",
    "blog.b2.title": "Tespih & Tasbih: Zikir & Dhikr Artık Apple App Store'da Yayında!",
    "blog.b2.desc": "Google Play'in ardından Tespih & Tasbih: Zikir & Dhikr uygulamamız şimdi iPhone ve iPad kullanıcıları için resmi olarak App Store'da yayınlandı! Gerçekçi boncuk fiziği, sesler, kıble pusulası ve zikir sayacı ile hemen App Store'dan indirebilirsiniz.",
    "faq.badge": "SIKÇA SORULAN SORULAR",
    "faq.title": "Merak Edilenler",
    "faq.q1": "Uygulamalarınızın Gizlilik Politikası sayfalarına nereden ulaşabilirim?",
    "faq.a1": "Her uygulamamızın kartında ve sayfanın altındaki menüde o uygulamaya özel Gizlilik Politikası bağlantısı yer almaktadır.",
    "faq.q2": "Uygulama içi satın alma veya abonelik sorunları için nasıl destek alabilirim?",
    "faq.a2": "İletişim bölümündeki formdan veya doğrudan soltechinapps@gmail.com e-posta adresimizden bize ulaşabilirsiniz.",
    "contact.badge": "İLETİŞİM",
    "contact.title": "Bizimle İletişime Geçin",
    "contact.subtitle": "Uygulama desteği, geri bildirim veya iş birliği talepleriniz için bize yazabilirsiniz.",
    "contact.info.title": "İletişim Bilgileri",
    "contact.info.desc": "Her türlü soru, öneri veya geri bildiriminiz için bize dilediğiniz zaman yazabilirsiniz.",
    "contact.info.email": "E-posta / Destek",
    "contact.info.response": "Genellikle 24–48 saat içinde yanıt verilir",
    "contact.info.beta_cta": "Kapalı Beta başvuruları için doğrudan e-posta ile başvurabilirsiniz →",
    "contact.location.title": "Konum",
    "contact.location.val": "Alacaatlı, Ankara, Türkiye",
    "contact.social.title": "Sosyal Medya & Mağazalar",
    "contact.form.title": "Bize Mesaj Gönderin",
    "contact.form.subtitle": "Mesajınız üçüncü taraf form sunucularına uğramadan doğrudan kendi e-posta uygulamanız üzerinden soltechinapps@gmail.com adresine hazırlanır.",
    "contact.form.name": "Adınız Soyadınız",
    "contact.form.name_ph": "Örn: Caner Yılmaz",
    "contact.form.email": "E-posta Adresiniz",
    "contact.form.email_ph": "ornek@eposta.com",
    "contact.form.topic": "İlgili Uygulama / Konu",
    "contact.form.opt.general": "Genel / İş Birliği",
    "contact.form.msg": "Mesajınız",
    "contact.form.msg_ph": "Mesajınızı buraya yazın...",
    "contact.form.submit": "E-posta Taslağını Aç",
    "contact.form.success": "E-posta uygulamanız hazırlandı! Açılmadıysa soltechinapps@gmail.com adresine doğrudan yazabilirsiniz.",
    "footer.desc": "Test odaklı ve kullanıcı deneyimi merkezli mobil uygulamalar ve oyunlar geliştiren bağımsız teknoloji stüdyosu.",
    "footer.col.apps": "Uygulamalarımız",
    "footer.col.legal": "Gizlilik & Doğrulama",
    "footer.privacy.dialpad": "Dialpad T9 Plus — Gizlilik Politikası",
    "footer.privacy.smsrulesplus": "SMSRulesPlus — Gizlilik Politikası",
    "footer.privacy.tespih": "Tespih & Tasbih — Gizlilik Politikası",
    "footer.col.links": "Hızlı Bağlantılar",
    "footer.rights": "Tüm hakları saklıdır.",
    "footer.pages_info": "GitHub Pages • TR / EN • Koyu / Açık",
    "beta.breadcrumb": "Kapalı Test Başvurusu",
    "beta.badge": "GOOGLE PLAY KAPALI TEST & APPLE TESTFLIGHT",
    "beta.title": "Kapalı Test Katılımı",
    "beta.desc": "Geliştirme aşamasındaki mobil uygulama ve oyunlarımızı ilk siz deneyin! Kapalı test ekibimize katılmak için e-posta yoluyla kolayca başvurabilirsiniz.",
    "beta.card.title": "E-posta ile Kolay Başvuru",
    "beta.card.desc": "Test davetiyenizi gönderebilmemiz için Google Play veya Apple ID hesabınızın bağlı olduğu e-posta adresinizden bize yazmanız yeterlidir.",
    "beta.card.email_label": "Resmi Başvuru E-posta Adresi:",
    "beta.btn.mailto": "✉️ E-posta Uygulamanızla Başvurun",
    "beta.btn.copy": "📋 E-postayı Kopyala",
    "beta.copied": "Kopyalandı! ✅",
    "beta.info.title": "E-postanızda Belirtmeniz Gerekenler:",
    "beta.info.item1": "Test etmek istediğiniz uygulama (Dialpad T9 Plus veya Tespih & Tasbih; mağaza dışı kişisel proje SMSRulesPlus için ise Türkiye içi ücretsiz APK talep edebilirsiniz)",
    "beta.info.item2": "Platformunuz (Android için Google Play e-postanız / iOS için Apple ID e-postanız)",
    "beta.info.item3": "Cihaz modeliniz (Örn: Samsung Galaxy S23, iPhone 14 Pro vb.)",
    "beta.info.item4": "Android için Google Play 14 günlük test kuralına katılım onayı",
    "beta.android_rule.title": "Google Play 14 Günlük Test Kuralı:",
    "beta.android_rule.desc": "Google Play politikaları gereğince, davet linkini kabul ettikten sonra test sürümünü indirip en az 14 gün boyunca cihazınızda yüklü tutmanız gerekmektedir.",
    "beta.active_apps.title": "Şu Anda Test Aşamasında Olan Projelerimiz",
    "beta.active_apps.desc": "Aşağıdaki projelerimizden dilediğinizi e-postanızda belirterek test grubuna dahil olabilirsiniz:",
    "beta.app2.tag": "Araçlar • Erken Erişim",
    "beta.app2.name": "Dialpad T9 Plus",
    "beta.app2.desc": "Google Play'de yayında! Yeni gelecek sürüm özelliklerinin erken erişim testi.",
    "beta.app3.tag": "Yaşam Tarzı • Erken Erişim",
    "beta.app3.name": "Tespih & Tasbih: Zikir & Dhikr",
    "beta.app3.desc": "iOS TestFlight ve yeni sürüm özelliklerinin kapalı testi.",
    "beta.app4.tag": "Araçlar • Kişisel Proje (Mağaza Dışı)",
    "beta.app4.name": "SMSRulesPlus",
    "beta.app4.desc": "Uzun süre mağazalarda yer almayacak kişisel proje. Varsayılan kuralları Türkiye'ye özeldir; merak eden veya ücretsiz ve keyifle denemek isteyen Türkiye'deki kullanıcılarla e-posta (soltechinapps@gmail.com) üzerinden APK memnuniyetle paylaşılır.",
    "beta.app.btn_apply": "Bu Projeyi Test Et →",
    "beta.kvkk_box.title": "KVKK & Veri Güvenliği Bilgilendirmesi",
    "beta.kvkk_box.desc": "Kendi e-posta istemcinizle gönüllü olarak ilettiğiniz bilgiler, yalnızca 6698 sayılı KVKK m. 5/2-c ve m. 5/2-f kapsamında Google Play Console ve/veya Apple App Store Connect (TestFlight) sistemlerinde kapalı test davetiyesi oluşturmak amacıyla işlenir. Bilgileriniz ticari veya pazarlama amaçlarıyla kullanılmaz. Detaylı bilgi için",
    "beta.kvkk_box.link": "KVKK Aydınlatma Metnimizi",
    "beta.kvkk_box.suffix": "inceleyebilirsiniz.",
    "cookie.badge": "ÇEREZ BİLDİRİMİ",
    "cookie.title": "Çerez ve Gizlilik Tercihleri",
    "cookie.desc": "Sitemizde tema ve dil tercihlerinizi hatırlamak için zorunlu yerel depolama kullanılır. Analitik komut dosyaları (Google Tag Manager / Analytics) rızanız olmadan KESİNLİKLE yüklenmez; yalnızca 'Tümünü Kabul Et' seçerseniz anonim ziyaretçi ölçümü başlar.",
    "cookie.btn_accept": "Tümünü Kabul Et",
    "cookie.btn_essential": "Yalnızca Zorunlular",
    "cookie.link_policy": "KVKK & Çerez Politikası →",
    "footer.legal.kvkk": "KVKK Aydınlatma Metni",
    "footer.legal.imprint": "Yasal Künye & Uyar-Kaldır",
    "footer.legal.cookies": "Çerez Tercihleri",
    "contact.kvkk_note": "E-posta ile iletişime geçerek, ilettiğiniz bilgilerin KVKK Aydınlatma Metni kapsamında yalnızca talebinizi yanıtlamak amacıyla işleneceğini kabul etmiş olursunuz.",
    "contact.form.consent": "KVKK Aydınlatma Metni'ni okudum. Bu form üçüncü taraf bir form sunucusuna veri göndermez; mesajım doğrudan kendi e-posta uygulamam üzerinden soltechinapps@gmail.com adresine hazırlanacaktır.",
    "beta.kvkk_note": "Başvurunuzu göndererek, sağladığınız testçi bilgilerinizin KVKK Aydınlatma Metni kapsamında kapalı test süreçleri için işlenmesini onaylamış olursunuz.",
    "beta.form.consent": "KVKK Aydınlatma Metni'ni okudum. Sağladığım testçi bilgilerimin Google Play Console ve/veya Apple TestFlight sistemlerine kaydedilerek kapalı test davetiyesi gönderilmesi amacıyla işlenmesini ve yurtdışı uygulama mağazası sunucularına aktarılmasını onaylıyorum.",
    "theme.light": "Açık",
    "theme.dark": "Koyu"
},
  en: {
    "nav.apps": "Apps & Games",
    "nav.about": "About",
    "nav.reviews": "Reviews",
    "nav.blog": "News",
    "nav.faq": "FAQ",
    "nav.contact": "Contact",
    "nav.beta": "Beta Program",
    "hero.badge": "MOBILE APPS & GAMES STUDIO",
    "hero.title.1": "Crafting Intuitive ",
    "hero.title.gradient": "Mobile Apps",
    "hero.title.2": " & Next-Gen Games",
    "hero.desc": "At soltechin, we design smart everyday utilities, mindful lifestyle applications, and engaging mobile games.",
    "hero.cta.explore": "Explore Our Apps",
    "hero.cta.beta": "Become a Beta Tester",
    "hero.cta.contact": "Get in Touch",
    "beta.banner.badge": "CLOSED BETA PROGRAM",
    "beta.banner.title": "Be the First to Test Our Apps & Games!",
    "beta.banner.desc": "Join our Google Play Closed Testing and Apple TestFlight community to get early access to upcoming releases.",
    "beta.banner.btn": "Become a Beta Tester →",
    "hero.stat.1": "Core Categories",
    "hero.stat.2": "Store Platforms",
    "hero.pill": "Live on Google Play & App Store",
    "apps.badge": "OUR PORTFOLIO",
    "apps.title": "Featured Apps & Games",
    "apps.subtitle": "High-performance mobile products with direct store links, dedicated pages, and transparent privacy policies.",
    "apps.tab.all": "All",
    "apps.tab.utilities": "Utilities",
    "apps.tab.lifestyle": "Lifestyle",
    "apps.tab.games": "Games",
    "app.dialpad.tag": "Utilities • Android",
    "app.dialpad.cat": "Utilities",
    "app.dialpad.desc": "Modern phone dialer and smart contact manager featuring fast T9 predictive search, customizable keypad themes, and seamless call management.",
    "app.dialpad.f1": "Smart T9 Search",
    "app.dialpad.f2": "Speed Dial",
    "app.dialpad.f3": "Custom Themes",
    "app.dialpad.f4": "Android Exclusive",
    "app.dialpad.beta_sub": "GET IT ON",
    "app.dialpad.beta_main": "Google Play",
    "app.dialpad.details_sub": "DEDICATED PAGE",
    "app.dialpad.details_main": "App Details & Preview →",
    "app.dialpad.badge": "Android Only",
    "app.tespih.cat": "Lifestyle",
    "app.tespih.desc": "A peaceful digital tasbih and dhikr counter offering realistic haptic feedback, soothing sound effects, daily target tracking, and detailed statistics.",
    "app.tespih.f1": "Haptic & Sound Feedback",
    "app.tespih.f2": "Custom Dhikr Goals",
    "app.tespih.f3": "Dark Mode",
    "app.tespih.f4": "Multi-Language Support",
    "app.tespih.beta_sub": "APPLE TESTFLIGHT",
    "app.tespih.beta_main": "Join iOS Beta →",
    "app.tespih.badge": "Android & iOS",
    "app.badge.get_it_on": "GET IT ON",
    "app.badge.app_store": "DOWNLOAD ON THE",
    "app.btn.playstore": "Google Play",
    "app.btn.appstore": "App Store",
    "app.btn.soon": "Coming Soon!",
    "app.link.details": "App Page",
    "app.link.privacy": "Privacy Policy",
    "app.link.terms": "Terms of Service",
    "about.badge": "ABOUT US",
    "about.title": "soltechin: Independent Mobile Studio",
    "about.p1": "soltechin is an independent mobile app and game development studio focused on user experience. We build simple, reliable, and distraction-free mobile products.",
    "about.h2.title": "Transparent Privacy",
    "about.h2.desc": "Dedicated Privacy Policy pages for each individual application.",
    "about.b1.title": "Simple & Intuitive Design",
    "about.b1.desc": "Clean, distraction-free interfaces focused directly on everyday utility.",
    "about.b2.title": "Lightweight & Fast",
    "about.b2.desc": "Carefully optimized code structure that runs smoothly without draining resources.",
    "about.b3.title": "Privacy First",
    "about.b3.desc": "We run no developer account servers; core data stays on-device (any third-party ad/map APIs are transparently disclosed in each app's Privacy Policy).",
    "about.b4.title": "Continuous Evolution",
    "about.b4.desc": "Products shaped, refined, and regularly updated through community feedback.",
    "reviews.badge": "COMMUNITY FEEDBACK",
    "reviews.title": "We're brand new — we'd love to hear your thoughts!",
    "reviews.subtitle": "We shape our mobile apps and games around your feedback. Share your experience, feature ideas, or bug reports to help us grow.",
    "reviews.cta.feedback": "💬 Send Feedback",
    "reviews.cta.beta": "🧪 Join Closed Beta Team",
    "blog.badge": "NEWS & UPDATES",
    "blog.title": "Latest from Our Studio",
    "blog.b1.date": "Dec 2026 • Live on Google Play!",
    "blog.b1.title": "Dialpad T9 Plus is Now Officially Live on Google Play Store!",
    "blog.b1.desc": "Following a successful closed beta, Dialpad T9 Plus is now available on Google Play with instant T9 contact search, Dual SIM routing, built-in call screens, and local spam protection!",
    "blog.b2.date": "November 2026 • Live! iOS & Apple",
    "blog.b2.title": "Tespih & Tasbih: Zikir & Dhikr is Now Live on the Apple App Store!",
    "blog.b2.desc": "Following its release on Google Play, Tespih & Tasbih: Zikir & Dhikr is now officially available for iPhone and iPad on the App Store! Download now to experience realistic tasbih physics, soothing sound effects, Qibla compass, and daily dhikr tracking.",
    "faq.badge": "FREQUENTLY ASKED QUESTIONS",
    "faq.title": "Common Questions",
    "faq.q1": "Where can I find the Privacy Policy for your applications?",
    "faq.a1": "Each application has its own dedicated Privacy Policy link on its card and in the footer menu.",
    "faq.q2": "How can I contact support for an app issue or feedback?",
    "faq.a2": "You can reach us anytime via the contact form below or email soltechinapps@gmail.com directly.",
    "contact.badge": "CONTACT US",
    "contact.title": "Let's Connect",
    "contact.subtitle": "Have feedback, support questions, or partnership inquiries? Drop us a message.",
    "contact.info.title": "Contact Information",
    "contact.info.desc": "Reach out for feedback, inquiries, or support anytime.",
    "contact.info.email": "Email / Support",
    "contact.info.response": "Typically responds within 24–48 hours",
    "contact.info.beta_cta": "Looking for Closed Beta? Apply directly via email →",
    "contact.location.title": "Location",
    "contact.location.val": "Alacaatli, Ankara, Türkiye",
    "contact.social.title": "Social Media & Stores",
    "contact.form.title": "Send Us a Message",
    "contact.form.subtitle": "No third-party form relay is used — your message opens directly in your own email app addressed to soltechinapps@gmail.com.",
    "contact.form.name": "Your Name",
    "contact.form.name_ph": "e.g., Alex Johnson",
    "contact.form.email": "Email Address",
    "contact.form.email_ph": "name@example.com",
    "contact.form.topic": "Select App / Topic",
    "contact.form.opt.general": "General / Partnership",
    "contact.form.msg": "Your Message",
    "contact.form.msg_ph": "Type your message here...",
    "contact.form.submit": "Open Email Draft",
    "contact.form.success": "Your email draft is ready! If your email client did not open automatically, please email soltechinapps@gmail.com directly.",
    "footer.desc": "Independent technology studio crafting test-driven, user experience oriented mobile apps and games.",
    "footer.col.apps": "Our Apps",
    "footer.col.legal": "Privacy & Verification",
    "footer.privacy.dialpad": "Dialpad T9 Plus — Privacy Policy",
    "footer.privacy.smsrulesplus": "SMSRulesPlus — Privacy Policy",
    "footer.privacy.tespih": "Tespih & Tasbih — Privacy Policy",
    "footer.col.links": "Quick Links",
    "footer.rights": "All rights reserved.",
    "footer.pages_info": "GitHub Pages • TR / EN • Dark / Light",
    "beta.breadcrumb": "Closed Beta Application",
    "beta.badge": "GOOGLE PLAY CLOSED TESTING & APPLE TESTFLIGHT",
    "beta.title": "Join Closed Beta",
    "beta.desc": "Be the first to experience our upcoming mobile apps and games! You can easily apply to join our closed testing community via email.",
    "beta.card.title": "Quick Application via Email",
    "beta.card.desc": "To receive your testing invitation, simply reach out to us using the email associated with your Google Play or Apple ID account.",
    "beta.card.email_label": "Official Application Email:",
    "beta.btn.mailto": "✉️ Apply via Email Client",
    "beta.btn.copy": "📋 Copy Email Address",
    "beta.copied": "Copied! ✅",
    "beta.info.title": "What to Include in Your Email:",
    "beta.info.item1": "App you wish to test (Dialpad T9 Plus or Tespih & Tasbih; for our non-store personal project SMSRulesPlus, Turkish users can request the free APK directly)",
    "beta.info.item2": "Target platform (Google Play email for Android / Apple ID email for iOS)",
    "beta.info.item3": "Device model (e.g., Samsung Galaxy S23, iPhone 14 Pro etc.)",
    "beta.info.item4": "Confirmation for Google Play 14-day continuous testing commitment (Android only)",
    "beta.android_rule.title": "Google Play 14-Day Testing Rule:",
    "beta.android_rule.desc": "Under Google Play developer policies, testers must download the build and keep it installed on their device for at least 14 consecutive days.",
    "beta.active_apps.title": "Projects Currently in Closed Beta",
    "beta.active_apps.desc": "Mention any of the projects below in your application email to join the testing track:",
    "beta.app2.tag": "Utilities • Early Access",
    "beta.app2.name": "Dialpad T9 Plus",
    "beta.app2.desc": "Live on Google Play! Early access testing track for upcoming dialer features.",
    "beta.app3.tag": "Lifestyle • Early Access",
    "beta.app3.name": "Tespih & Tasbih: Zikir & Dhikr",
    "beta.app3.desc": "Apple TestFlight and early access testing for new features and refinements.",
    "beta.app4.tag": "Utilities • Personal Project (Not on Stores)",
    "beta.app4.name": "SMSRulesPlus",
    "beta.app4.desc": "Personal project that won't be on app stores for a long time. Because its default rules are Türkiye-specific, the APK is gladly shared via email (soltechinapps@gmail.com) with curious Turkish users who'd like to use it for fun and free.",
    "beta.app.btn_apply": "Test This App →",
    "beta.kvkk_box.title": "KVKK & Privacy Notice",
    "beta.kvkk_box.desc": "Information voluntarily sent via your email client is processed solely under Turkish Data Protection Law (KVKK Art. 5/2-c and 5/2-f) and GDPR Art. 6/1-b to enroll your email into Google Play Console and/or Apple App Store Connect (TestFlight) to deliver beta invitations. Your data is never used for marketing or commercial sales. For details, please review our",
    "beta.kvkk_box.link": "KVKK Clarification Text",
    "beta.kvkk_box.suffix": ".",
    "cookie.badge": "COOKIE NOTICE",
    "cookie.title": "Cookie & Privacy Preferences",
    "cookie.desc": "We use essential local storage to remember your theme and language preferences. Analytics scripts (Google Tag Manager / Analytics) are NEVER loaded without your explicit opt-in consent; anonymous visitor counting starts only if you click 'Accept All'.",
    "cookie.btn_accept": "Accept All",
    "cookie.btn_essential": "Essential Only",
    "cookie.link_policy": "KVKK & Cookie Policy →",
    "footer.legal.kvkk": "KVKK Clarification Text",
    "footer.legal.imprint": "Legal Imprint & Notice-Takedown",
    "footer.legal.cookies": "Cookie Preferences",
    "contact.kvkk_note": "By contacting us via email, you acknowledge that your personal data will be processed in accordance with our KVKK Clarification Text solely to respond to your inquiry.",
    "contact.form.consent": "I have read the KVKK Clarification Text. This form does not transmit data through any third-party form relay; it prepares an email directly in my own email app addressed to soltechinapps@gmail.com.",
    "beta.kvkk_note": "By submitting your tester application, you confirm that your provided information will be processed under our KVKK Clarification Text for closed testing purposes.",
    "beta.form.consent": "I have read the KVKK Clarification Text. I consent to the enrollment of my testing credentials into Google Play Console and/or Apple TestFlight to receive beta invitations and the requisite cross-border data transfer to app store servers.",
    "theme.light": "Light",
    "theme.dark": "Dark"
}
};

document.addEventListener("DOMContentLoaded", () => {
  // 1. Theme Management (Dark / Light)
  const savedTheme = localStorage.getItem("soltechin_theme") || "dark";
  const themeBtn = document.getElementById("themeToggle");
  const heroLogoImg = document.getElementById("heroLogoImg");

  function updateThemeButton(theme, lang) {
    if (!themeBtn) return;
    const isDark = theme === "dark";
    if (lang === "tr") {
      themeBtn.innerHTML = isDark ? "☀️ Açık" : "🌙 Koyu";
      themeBtn.setAttribute("aria-label", isDark ? "Açık Temaya Geç" : "Koyu Temaya Geç");
      themeBtn.setAttribute("title", isDark ? "Açık Tema" : "Koyu Tema");
    } else {
      themeBtn.innerHTML = isDark ? "☀️ Light" : "🌙 Dark";
      themeBtn.setAttribute("aria-label", isDark ? "Switch to Light Theme" : "Switch to Dark Theme");
      themeBtn.setAttribute("title", isDark ? "Light Theme" : "Dark Theme");
    }
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("soltechin_theme", theme);
    const currentLang = localStorage.getItem("soltechin_lang") || "tr";
    updateThemeButton(theme, currentLang);
    if (heroLogoImg) {
      const prefix = heroLogoImg.getAttribute("data-asset-prefix") || "";
      heroLogoImg.src = theme === "dark"
        ? `${prefix}assets/img/logo-dark.jpg`
        : `${prefix}assets/img/logo-light.png`;
    }
  }

  applyTheme(savedTheme);

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      applyTheme(current === "dark" ? "light" : "dark");
    });
  }

  // 2. Language Management (TR / EN & Future Languages Combo)
  const savedLang = localStorage.getItem("soltechin_lang") || "tr";
  const langSelect = document.getElementById("langSelect");
  const langBtn = document.getElementById("langToggle");

  function applyLanguage(lang) {
    document.documentElement.setAttribute("lang", lang);
    localStorage.setItem("soltechin_lang", lang);
    if (langSelect) {
      langSelect.value = lang;
    }
    if (langBtn) {
      langBtn.innerHTML = lang === "tr" ? "🇹🇷 TR" : "🇬🇧 EN";
    }

    const currentTheme = document.documentElement.getAttribute("data-theme") || localStorage.getItem("soltechin_theme") || "dark";
    updateThemeButton(currentTheme, lang);

    const dict = translations[lang] || translations.tr;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (dict[key]) {
        el.setAttribute("placeholder", dict[key]);
      }
    });
    // Toggle bilingual blocks on legal/detail pages cleanly
    document.querySelectorAll("[data-lang-block]").forEach((block) => {
      // If the block is an independent legal section, keep both visible and reorder them
      if (block.classList.contains("legal-section")) {
        block.style.display = "block";
        if (lang === "tr") {
          block.style.order = block.getAttribute("data-lang-block") === "tr" ? "1" : "3";
        } else {
          block.style.order = block.getAttribute("data-lang-block") === "en" ? "1" : "3";
        }
      } else {
        if (block.getAttribute("data-lang-block") === lang) {
          block.style.display = "";
        } else {
          block.style.display = "none";
        }
      }
    });

    // Control legal divider order between TR and EN
    document.querySelectorAll(".legal-divider").forEach((divider) => {
      divider.style.order = "2";
    });

    // Update cookie banner policy link for active language
    const cookiePolicyLinkEl = document.getElementById("cookiePolicyLink");
    if (cookiePolicyLinkEl) {
      cookiePolicyLinkEl.setAttribute("href", getCookiePolicyUrl(lang));
    }

    // Update document title dynamically based on route and language
    const path = window.location.pathname.toLowerCase();
    if (path.includes("privacy-policies")) {
      if (path.includes("dialt9plus")) {
        document.title = lang === "tr"
          ? "Dialpad T9 Plus — Gizlilik Politikası | soltechin"
          : "Dialpad T9 Plus — Privacy Policy | soltechin";
      } else if (path.includes("smsrulesplus")) {
        document.title = lang === "tr"
          ? "SMSRulesPlus — Gizlilik Politikası | soltechin"
          : "SMSRulesPlus — Privacy Policy | soltechin";
      } else {
        document.title = lang === "tr"
          ? "Tespih & Tasbih: Zikir & Dhikr — Gizlilik Politikası | soltechin"
          : "Tespih & Tasbih: Zikir & Dhikr — Privacy Policy | soltechin";
      }
    } else if (path.includes("terms")) {
      if (path.includes("dialpad")) {
        document.title = lang === "tr"
          ? "Dialpad T9 Plus — Hizmet Şartları | soltechin"
          : "Dialpad T9 Plus — Terms of Service | soltechin";
      } else if (path.includes("smsrulesplus")) {
        document.title = lang === "tr"
          ? "SMSRulesPlus — Hizmet Şartları | soltechin"
          : "SMSRulesPlus — Terms of Service | soltechin";
      } else if (path.includes("tespih")) {
        document.title = lang === "tr"
          ? "Tespih & Tasbih: Zikir & Dhikr — Hizmet Şartları | soltechin"
          : "Tespih & Tasbih: Zikir & Dhikr — Terms of Service | soltechin";
      } else {
        document.title = lang === "tr"
          ? "Hizmet Şartları Belgeleri | soltechin"
          : "Terms of Service Documents | soltechin";
      }
    } else if (path.includes("kvkk")) {
      document.title = lang === "tr"
        ? "KVKK Aydınlatma Metni & Çerez Politikası — soltechin"
        : "KVKK Clarification Text & Cookie Policy — soltechin";
    } else if (path.includes("kunye")) {
      document.title = lang === "tr"
        ? "Yasal Künye & Uyar-Kaldır Bildirimi — soltechin"
        : "Legal Imprint & Notice-and-Takedown — soltechin";
    } else if (path.includes("beta-test")) {
      document.title = lang === "tr" 
        ? "Kapalı Test Katılımcı Başvurusu — soltechin" 
        : "Closed Beta Tester Application — soltechin";
    } else if (path.includes("dialpad-t9-plus")) {
      document.title = lang === "tr"
        ? "Dialpad T9 Plus — soltechin Araçlar"
        : "Dialpad T9 Plus — soltechin Utilities";
    } else if (path.includes("smsrulesplus")) {
      document.title = lang === "tr"
        ? "SMSRulesPlus — soltechin Araçlar"
        : "SMSRulesPlus — soltechin Utilities";
    } else if (path.includes("tespih-tasbih")) {
      document.title = lang === "tr"
        ? "Tespih & Tasbih: Zikir & Dhikr — soltechin Yaşam Tarzı"
        : "Tespih & Tasbih: Zikir & Dhikr — soltechin Lifestyle";
    } else {
      document.title = lang === "tr"
        ? "soltechin — Mobil Uygulamalar & Yeni Nesil Oyunlar"
        : "soltechin — Mobile Apps & Next-Gen Games";
    }
  }

  applyLanguage(savedLang);

  if (langSelect) {
    langSelect.addEventListener("change", (e) => {
      applyLanguage(e.target.value);
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const current = localStorage.getItem("soltechin_lang") || "tr";
      applyLanguage(current === "tr" ? "en" : "tr");
    });
  }

  // 3. App Category Filtering
  const tabBtns = document.querySelectorAll(".tab-btn");
  const appCards = document.querySelectorAll(".app-card");

  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      tabBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const filter = btn.getAttribute("data-filter");

      appCards.forEach((card) => {
        const cat = card.getAttribute("data-category");
        if (filter === "all" || cat === filter) {
          card.style.display = "flex";
        } else {
          card.style.display = "none";
        }
      });
    });
  });

  // 4. FAQ Accordion
  document.querySelectorAll(".faq-question").forEach((qBtn) => {
    qBtn.addEventListener("click", () => {
      const item = qBtn.closest(".faq-item");
      item.classList.toggle("open");
    });
  });

  // 5. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
    });
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => navLinks.classList.remove("mobile-open"));
    });
  }

  // 6. Contact Form Direct Email Composer (Zero third-party form relay — KVKK Art. 9 & GDPR compliant)
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");
  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const lang = localStorage.getItem("soltechin_lang") || "tr";
      const nameVal = (contactForm.querySelector("[name='Ad_Soyad']")?.value || "").trim();
      const emailVal = (contactForm.querySelector("[name='Eposta']")?.value || "").trim();
      const topicEl = contactForm.querySelector("[name='Konu']");
      const topicText = topicEl && topicEl.selectedIndex >= 0
        ? topicEl.options[topicEl.selectedIndex].text
        : "Genel";
      const msgVal = (contactForm.querySelector("[name='Mesaj']")?.value || "").trim();

      const subject = `[soltechin] ${topicText}`;
      const bodyLines = lang === "tr"
        ? [
            `Ad Soyad: ${nameVal}`,
            `E-posta: ${emailVal}`,
            `Konu: ${topicText}`,
            "",
            msgVal
          ]
        : [
            `Name: ${nameVal}`,
            `Email: ${emailVal}`,
            `Topic: ${topicText}`,
            "",
            msgVal
          ];

      const mailtoUrl =
        `mailto:soltechinapps@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join("\n"))}`;

      window.location.href = mailtoUrl;

      formFeedback.textContent = translations[lang]["contact.form.success"];
      formFeedback.style.display = "block";
    });
  }

  // 7. Cookie Banner & Strict Opt-In GTM Loader (Zero pre-consent Google requests)
  const GTM_ID = "GTM-N96SBWG2";

  function clearAnalyticsCookies() {
    const names = document.cookie.split(";").map((c) => c.split("=")[0].trim());
    const hostParts = window.location.hostname.split(".");
    const domains = [window.location.hostname];
    if (hostParts.length >= 2) {
      domains.push("." + hostParts.slice(-2).join("."));
    }
    names.forEach((name) => {
      if (name === "_ga" || name.startsWith("_ga_") || name === "_gid" || name === "_gat") {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
        domains.forEach((d) => {
          document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
        });
      }
    });
  }

  function loadGtmScriptOnce() {
    if (document.getElementById("soltechin-gtm-script")) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag("consent", "default", {
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
      analytics_storage: "granted"
    });
    window.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
    const s = document.createElement("script");
    s.id = "soltechin-gtm-script";
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`;
    document.head.appendChild(s);
  }

  function updateAnalyticsConsent(granted) {
    if (granted) {
      loadGtmScriptOnce();
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "granted"
        });
      }
    } else {
      if (typeof window.gtag === "function") {
        window.gtag("consent", "update", {
          ad_storage: "denied",
          ad_user_data: "denied",
          ad_personalization: "denied",
          analytics_storage: "denied"
        });
      }
      clearAnalyticsCookies();
    }
  }

  // Only load GTM automatically if user has ALREADY explicitly opted in
  if (localStorage.getItem("soltechin_cookie_consent") === "all") {
    loadGtmScriptOnce();
  }

  function getCookiePolicyUrl(langOverride) {
    const activeLang = langOverride || localStorage.getItem("soltechin_lang") || "tr";
    const anchor = activeLang === "en" ? "cookie-policy-en" : "cerez-politikasi";
    const p = window.location.pathname.toLowerCase();
    if (p.includes("/privacy-policies")) {
      return `https://soltechin.github.io/kvkk/index.html#${anchor}`;
    } else if (
      p.includes("/apps/") ||
      p.includes("/terms/dialpad") ||
      p.includes("/terms/tespih") ||
      p.includes("/terms/smsrulesplus")
    ) {
      return `../../kvkk/index.html#${anchor}`;
    } else if (
      p.includes("/terms/") ||
      p.includes("/kvkk/") ||
      p.includes("/kunye/")
    ) {
      return `../kvkk/index.html#${anchor}`;
    }
    return `kvkk/index.html#${anchor}`;
  }

  function initCookieBanner() {
    let banner = document.getElementById("cookieBanner");
    const currentLang = localStorage.getItem("soltechin_lang") || "tr";
    const dict = translations[currentLang] || translations.tr;
    const policyUrl = getCookiePolicyUrl();

    if (!banner) {
      banner = document.createElement("div");
      banner.id = "cookieBanner";
      banner.className = "cookie-banner";
      banner.setAttribute("role", "dialog");
      banner.setAttribute("aria-live", "polite");
      banner.setAttribute("aria-label", "Çerez ve Gizlilik Bildirimi");
      banner.innerHTML = `
        <div class="cookie-banner-inner">
          <div class="cookie-banner-header">
            <div class="cookie-badge-pill">
              <span class="cookie-icon">🍪</span>
              <span class="cookie-badge-text" data-i18n="cookie.badge">${dict["cookie.badge"] || "ÇEREZ BİLDİRİMİ"}</span>
            </div>
            <button type="button" class="cookie-close-btn" id="cookieDismiss" aria-label="Kapat">✕</button>
          </div>
          <h4 class="cookie-banner-title" data-i18n="cookie.title">${dict["cookie.title"] || "Çerez ve Gizlilik Tercihleri"}</h4>
          <p class="cookie-banner-desc" data-i18n="cookie.desc">
            ${dict["cookie.desc"] || "Sitemizde kullanıcı deneyiminizi geliştirmek, tema ve dil tercihlerinizi hatırlamak amacıyla zorunlu ve işlevsel yerel depolama/çerezler kullanıyoruz. Detaylı bilgi için KVKK Aydınlatma Metni ve Çerez Politikamızı inceleyebilirsiniz."}
          </p>
          <div class="cookie-banner-actions">
            <button type="button" class="btn btn-primary btn-sm cookie-btn-accept" id="cookieAcceptAll" data-i18n="cookie.btn_accept">
              ${dict["cookie.btn_accept"] || "Tümünü Kabul Et"}
            </button>
            <button type="button" class="btn btn-secondary btn-sm cookie-btn-essential" id="cookieAcceptEssential" data-i18n="cookie.btn_essential">
              ${dict["cookie.btn_essential"] || "Yalnızca Zorunlular"}
            </button>
            <a href="${policyUrl}" class="cookie-policy-link" id="cookiePolicyLink" data-i18n="cookie.link_policy">
              ${dict["cookie.link_policy"] || "KVKK & Çerez Politikası →"}
            </a>
          </div>
        </div>
      `;
      document.body.appendChild(banner);
    }

    const consent = localStorage.getItem("soltechin_cookie_consent");

    function showBanner() {
      banner.style.display = "block";
      setTimeout(() => {
        banner.classList.add("visible");
      }, 50);
    }

    function hideBanner() {
      banner.classList.remove("visible");
      setTimeout(() => {
        banner.style.display = "none";
      }, 350);
    }

    // Auto show if not previously decided
    if (!consent) {
      setTimeout(showBanner, 700);
    }

    const btnAcceptAll = document.getElementById("cookieAcceptAll");
    if (btnAcceptAll) {
      btnAcceptAll.addEventListener("click", () => {
        localStorage.setItem("soltechin_cookie_consent", "all");
        updateAnalyticsConsent(true);
        hideBanner();
      });
    }

    const btnAcceptEssential = document.getElementById("cookieAcceptEssential");
    if (btnAcceptEssential) {
      btnAcceptEssential.addEventListener("click", () => {
        localStorage.setItem("soltechin_cookie_consent", "essential");
        updateAnalyticsConsent(false);
        hideBanner();
      });
    }

    const btnDismiss = document.getElementById("cookieDismiss");
    if (btnDismiss) {
      btnDismiss.addEventListener("click", () => {
        if (!localStorage.getItem("soltechin_cookie_consent")) {
          localStorage.setItem("soltechin_cookie_consent", "essential");
          updateAnalyticsConsent(false);
        }
        hideBanner();
      });
    }

    // Connect open cookie settings triggers across pages
    document.querySelectorAll("#openCookieSettings, [data-open-cookie-settings]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        showBanner();
      });
    });

    window.soltechinCookieBanner = {
      open: showBanner,
      close: hideBanner
    };
  }

  initCookieBanner();
});
