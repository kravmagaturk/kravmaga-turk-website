/* Draft: translation controls for the separate academy application. */
(function () {
  'use strict';
  if (!/^\/online-akademi\/?$/.test(location.pathname) || document.getElementById('academy-language')) return;
  const extra = {
    'Menüyü aç':['Open menu','Ouvrir le menu','Menü öffnen'],
    'Menüyü kapat':['Close menu','Fermer le menu','Menü schließen'],
    'İLETİŞİM':['CONTACT','CONTACT','KONTAKT'],
    'Video ve haber aboneliği':['Video and news subscription','Abonnement aux vidéos et actualités','Video- und Nachrichtenabonnement'],
    'E-posta adresin':['Your email address','Votre adresse e-mail','Ihre E-Mail-Adresse'],
    'Abone ol':['Subscribe','S’abonner','Abonnieren'],
    'Abonelikten çık':['Unsubscribe','Se désabonner','Abmelden'],
    'KVKK Aydınlatma Metni':['Privacy notice','Notice de confidentialité','Datenschutzhinweise'],
    '© Krav Maga Türk • Online Eğitim':['© Krav Maga Türk • Online training','© Krav Maga Türk • Formation en ligne','© Krav Maga Türk • Online-Training'],
    'Failed to fetch':['Connection failed. Please try again.','Échec de la connexion. Veuillez réessayer.','Verbindung fehlgeschlagen. Bitte versuchen Sie es erneut.'],
    '▶ Seçili':['▶ Selected','▶ Sélectionné','▶ Ausgewählt'],
    '↶ 10 sn':['↶ 10 sec','↶ 10 s','↶ 10 Sek.'],
    '10 sn ↷':['10 sec ↷','10 s ↷','10 Sek. ↷'],
    '• ONLINE EĞİTİM':['• ONLINE TRAINING','• FORMATION EN LIGNE','• ONLINE-TRAINING'],
    'Google Hesabını Bağla':['Link Google account','Associer un compte Google','Google-Konto verknüpfen'],
    'Çıkış / Başka Üye':['Sign out / another member','Déconnexion / autre membre','Abmelden / anderes Mitglied'],
    'Online eğitim için yöneticiden onay alınız. Sicil numaranızı girerek erişim isteği gönderin. Onaydan sonra Google hesabınızı bağlayıp diğer cihazlardan giriş yapabilirsiniz.':['Obtain administrator approval for online training. Enter your registration number to request access. After approval, you can link your Google account to sign in on other devices.','Obtenez l’autorisation de l’administrateur pour la formation en ligne. Saisissez votre numéro d’inscription pour demander l’accès. Après approbation, vous pouvez associer votre compte Google pour vous connecter sur d’autres appareils.','Holen Sie die Freigabe der Verwaltung für das Online-Training ein. Geben Sie Ihre Registrierungsnummer ein, um Zugang zu beantragen. Nach der Freigabe können Sie Ihr Google-Konto für die Anmeldung auf anderen Geräten verknüpfen.'],
    'Videoyu yeniden yükle':['Reload video','Recharger la vidéo','Video neu laden'],
    'TR / EN · Panel dili':['TR / EN · Player language','TR / EN · Langue du lecteur','TR / EN · Playersprache'],
    'Ders açıklaması':['Lesson description','Description du cours','Lektionsbeschreibung'],
    'PDF ders dokümanını indir':['Download lesson PDF','Télécharger le document PDF du cours','Lektionsdokument als PDF herunterladen'],
    'Online eğitim erişimi diploma/sicil yönetici panelinden onaylanır.':['Online training access is approved through the diploma and registration administration panel.','L’accès à la formation en ligne est approuvé dans le panneau d’administration des diplômes et inscriptions.','Der Zugang zum Online-Training wird im Verwaltungsbereich für Diplome und Registrierungen freigegeben.'],
    'Video ve haber bildirimleri':['Video and news updates','Actualités et nouvelles vidéos','Video- und Nachrichtenmeldungen'],
    'Abone olursanız yeni eğitim videoları ve haberleri e-postayla alırsınız. Abonelik derslere giriş için zorunlu değildir.':['Subscribe to receive new training videos and news by email. A subscription is not required to access lessons.','Abonnez-vous pour recevoir les nouvelles vidéos et actualités par e-mail. L’abonnement n’est pas nécessaire pour accéder aux cours.','Abonnieren Sie neue Trainingsvideos und Nachrichten per E-Mail. Ein Abonnement ist für den Zugang zu den Lektionen nicht erforderlich.'],
    'E-posta adresi':['Email address','Adresse e-mail','E-Mail-Adresse'],
    'E-posta duyurularını almak istiyorum.':['I wish to receive email announcements.','Je souhaite recevoir les annonces par e-mail.','Ich möchte Mitteilungen per E-Mail erhalten.'],
    'Abonelik verileri için':['For subscription data, see the','Pour les données d’abonnement, consultez','Für Abonnementdaten lesen Sie'],
    'KVKK aydınlatma metnini':['privacy notice','notice de confidentialité','Datenschutzhinweise'],
    'inceleyebilirsiniz.':['.','.','.'],
    'Ücretsiz abone ol':['Subscribe for free','S’abonner gratuitement','Kostenlos abonnieren'],
    'Sicil numarasıyla giriş':['Sign in with registration number','Connexion avec numéro d’inscription','Anmeldung mit Registrierungsnummer'],
    'Kayıt numarası':['Registration number','Numéro d’inscription','Registrierungsnummer'],
    'KM sicil numaranız':['Your KM registration number','Votre numéro d’inscription KM','Ihre KM-Registrierungsnummer'],
    'Derslere gir':['Enter lessons','Accéder aux cours','Zu den Lektionen'],
    'Yalnız KMT yönetiminde online eğitim erişimi açılmış faal öğrenciler giriş yapabilir.':['Only active students granted online training access by KMT administration can sign in.','Seuls les élèves actifs autorisés par l’administration KMT peuvent se connecter.','Nur aktive Schüler mit Online-Zugang der KMT-Verwaltung können sich anmelden.'],
    'Online Eğitim':['Online training','Formation en ligne','Online-Training'],
    'KRAV MAGA TÜRK • EĞİTİM PLATFORMU':['KRAV MAGA TÜRK • LEARNING PLATFORM','KRAV MAGA TÜRK • PLATEFORME DE FORMATION','KRAV MAGA TÜRK • LERNPLATTFORM'],
    'Basic Combatives, The Best Defense ve Materyal ana müfredatı; video dersleri, Practitioner / Graduate test hazırlığı ve kişisel ilerleme takibiyle tek platformda.':['Basic Combatives, The Best Defense and equipment training in one platform, with video lessons, Practitioner and Graduate test preparation and personal progress tracking.','Basic Combatives, The Best Defense et matériel sur une plateforme : cours vidéo, préparation aux tests Practitioner et Graduate et suivi individuel.','Basic Combatives, The Best Defense und Materialtraining auf einer Plattform: Videolektionen, Vorbereitung auf Practitioner- und Graduate-Tests und persönliche Fortschrittsübersicht.'],
    'Üye çıkışı':['Sign out','Déconnexion','Abmelden'],
    'Giriş kontrol ediliyor…':['Checking sign-in…','Vérification de la connexion…','Anmeldung wird geprüft…'],
    'Giriş yapıldı.':['Signed in.','Connexion réussie.','Angemeldet.'],
    'Kayıt bulunamadı veya online eğitim erişiminiz henüz açılmadı.':['Record not found or online training access has not yet been enabled.','Inscription introuvable ou accès à la formation en ligne non encore activé.','Datensatz nicht gefunden oder Online-Zugang noch nicht freigeschaltet.'],
    'Çok fazla deneme yapıldı. 15 dakika sonra yeniden deneyin.':['Too many attempts. Try again in 15 minutes.','Trop de tentatives. Réessayez dans 15 minutes.','Zu viele Versuche. Bitte in 15 Minuten erneut versuchen.'],
    'Müfredat':['Curriculum','Programme','Lehrplan'],
    'Temel Hareketler':['Basic movements','Mouvements de base','Grundbewegungen'],
    'Tekmeler':['Kicks','Coups de pied','Tritte'],
    'Yer Hareketleri':['Ground movements','Mouvements au sol','Bodenbewegungen'],
    'Ayı Sarılması':['Bear hugs','Saisies de type bear hug','Umklammerungen'],
    'Bilek Kilitleri':['Wrist locks','Clés de poignet','Handgelenkgriffe'],
    'Sopa Savunma':['Defence against a stick','Défense contre un bâton','Abwehr gegen einen Stock'],
    'Bıçak Savunma':['Knife defence','Défense contre un couteau','Messerabwehr'],
    'Materyal':['Equipment','Matériel','Ausrüstung'],
    'TAMAMLANAN':['COMPLETED','TERMINÉS','ABGESCHLOSSEN'],
    'TOPLAM DERS':['TOTAL LESSONS','TOTAL DES COURS','LEKTIONEN GESAMT'],
    'İLERLEME':['PROGRESS','PROGRESSION','FORTSCHRITT'],
    'İZLENEN DK.':['MINUTES WATCHED','MINUTES VISIONNÉES','ANGESEHENE MINUTEN'],
    'Video yükleniyor…':['Loading video…','Chargement de la vidéo…','Video wird geladen…'],
    'Video açılamadı. Dersi yeniden seçin.':['The video could not be opened. Select the lesson again.','Impossible d’ouvrir la vidéo. Sélectionnez à nouveau le cours.','Das Video konnte nicht geöffnet werden. Wählen Sie die Lektion erneut.'],
    'Online Akademi Belgeleri':['Online Academy documents','Documents de l’académie en ligne','Dokumente der Online-Akademie'],
    'Belgeler yükleme sırasında seçilen erişim iznine göre gösterilir.':['Documents are shown according to the access permissions selected when uploaded.','Les documents sont affichés selon les autorisations choisies lors de leur ajout.','Dokumente werden entsprechend der beim Hochladen gewählten Zugriffsrechte angezeigt.'],
    'Belgeleri göster':['Show documents','Afficher les documents','Dokumente anzeigen'],
    'Önce Online Akademi hesabınızla giriş yapın.':['First sign in to your Online Academy account.','Connectez-vous d’abord à votre compte de l’académie en ligne.','Melden Sie sich zuerst bei Ihrem Online-Akademie-Konto an.'],
    'İndir':['Download','Télécharger','Herunterladen']
  };
  const lessonRows = [
    ['Kida_Selam Vermek','Kida: greeting','Kida : saluer','Kida: Begrüßung'],
    ['Gösteri İlk Giriş','First demonstration','Première démonstration','Erste Vorführung'],
    ['Dersleri nasıl uygulayacağız','How to practise the lessons','Comment pratiquer les cours','So üben wir die Lektionen'],
    ['Antrenmana Başlamadan Önce Isınma Tekniği','Warm-up before training','Échauffement avant l’entraînement','Aufwärmen vor dem Training'],
    ['Krav Maga Sisteminde Genel Duruş Teknikleri','Basic stances in Krav Maga','Postures de base en Krav Maga','Grundstellungen im Krav Maga'],
    ['Hareketlerde Nefes Verme Tekniği (Önemli)','Breathing out during movement (important)','Expirer pendant les mouvements (important)','Ausatmen bei Bewegungen (wichtig)'],
    ['Refleks sistemini geliştirme oyunları','Games for developing reflexes','Jeux pour développer les réflexes','Spiele zur Entwicklung der Reflexe'],
    ['Hız ve Güç verme Teknik Ayrımı Nedir?','The difference between speed and power','Différence entre vitesse et puissance','Unterschied zwischen Geschwindigkeit und Kraft'],
    ['Çapraz Çekiç Yumruk Vuruşları','Cross-body hammer-fist strikes','Frappes croisées en marteau','Gekreuzte Hammerfaustschläge'],
    ['Çekiç yumruk (Hammer Fist)','Hammer fist','Frappe en marteau','Hammerfaust'],
    ['Çekiç yumruk, Yana, Öne, Geriye Vurmak','Hammer fist: sideways, forwards and backwards','Frappe en marteau : côté, avant et arrière','Hammerfaust: seitwärts, vorwärts und rückwärts'],
    ['Yatay ve Dikey Dirsek vuruşları','Horizontal and vertical elbow strikes','Coups de coude horizontaux et verticaux','Horizontale und vertikale Ellbogenschläge'],
    ['Kasık Vuruşlarını uygulamak Vaga Vagal Şok Nedir?','Groin-strike practice and vagal shock','Travail des frappes à l’aine et choc vagal','Übung von Leistentreffern und vagaler Schock'],
    ['Saldırgan Saçınızı Çekerse Ne Yaparsınız?','What if an attacker pulls your hair?','Que faire si un agresseur tire vos cheveux ?','Was tun, wenn ein Angreifer an den Haaren zieht?'],
    ['Saldırgan Yumruk Atarsa Nasıl Savunma Yapılır?','Defence against a punch','Défense contre un coup de poing','Abwehr eines Faustschlags'],
    ['Saldırgan yakanızı tutarsa?','What if an attacker grabs your collar?','Que faire si un agresseur saisit votre col ?','Was tun, wenn ein Angreifer den Kragen greift?'],
    ['Yumruk Nasıl Atılır?','How to throw a punch','Comment donner un coup de poing','Wie man einen Faustschlag ausführt'],
    ['Diz Vuruşu Nasıl Yapılır?','How to perform a knee strike','Comment effectuer un coup de genou','Wie man einen Kniestoß ausführt'],
    ['Ayak Esnetme Çalışması','Foot and ankle stretching','Étirements des pieds et des chevilles','Fuß- und Knöcheldehnung'],
    ['Kaval İle Uyluk Vuruşu Low Kick','Low kick: shin to thigh','Low kick : tibia vers la cuisse','Low Kick: Schienbein zum Oberschenkel'],
    ['Yan Tekme Nasıl Atılır?','How to perform a side kick','Comment effectuer un coup de pied latéral','Wie man einen Seitwärtstritt ausführt'],
    ['Yere Düşerken Nelere Dikkat Edecğiz','What to consider when falling','Points à surveiller lors d’une chute','Worauf beim Fallen zu achten ist'],
    ['Düşürmek için fizik denge açıları uygulamak','Balance and angles in takedown practice','Équilibre et angles dans le travail de projection','Gleichgewicht und Winkel beim Falltraining'],
    ['Yere Düştük Nasıl Kalkacağız?','Getting up after a fall','Se relever après une chute','Nach einem Sturz aufstehen'],
    ['Üzerimizdeki bir saldırganı itmek','Creating space from an attacker above','Créer de l’espace face à un agresseur au-dessus','Abstand zu einem Angreifer über uns schaffen'],
    ['Yerde Kolu Kitlemek','Arm control on the ground','Contrôle du bras au sol','Armkontrolle am Boden'],
    ['Yere Düştük Ayaktaki saldırganın Ayağına Makas Atmak','Ground scenario: leg scissors','Scénario au sol : ciseaux aux jambes','Bodenszenario: Beinschere'],
    ['Takla Atmak','Rolling','Roulade','Rollen'],
    ['Yere Düştünüz Size Tekme Atılırsa?','On the ground: responding to a kick','Au sol : réagir à un coup de pied','Am Boden: Reaktion auf einen Tritt'],
    ['Yere Düştünüz Birden fazla Kişiye Tekme Atmak','Ground scenario with multiple people','Scénario au sol avec plusieurs personnes','Bodenszenario mit mehreren Personen'],
    ['Yere Düştünüz Ayaklarınızdan Tutulursa?','On the ground: feet held','Au sol : pieds saisis','Am Boden: Festhalten der Füße'],
    ['Yerde Size Yandan boynunuza Saldırması','Ground scenario: neck attack from the side','Au sol : attaque au cou de côté','Am Boden: seitlicher Angriff auf den Hals'],
    ['Arkadan Boyun Saldırısı','Neck attack from behind','Attaque au cou par derrière','Halsangriff von hinten'],
    ['Bilek Tuşlarından Kurtulmada Isınma Teknikleri','Warm-up for wrist-grab releases','Échauffement pour les dégagements de poignet','Aufwärmen für das Lösen von Handgelenkgriffen'],
    ['Sopa Saldırılarında , Sopanın Tehlikeli Bölgeleri','Stick threats: dangerous areas','Menaces au bâton : zones dangereuses','Stockbedrohung: gefährliche Bereiche'],
    ['Saldırgan Bacaklara Beyzbol Sopa İle Saldırırsa','Baseball-bat threat to the legs','Menace aux jambes avec une batte de baseball','Bedrohung der Beine mit einem Baseballschläger'],
    ['Orta Seviye Yandan Sopa Vuruşundaki kilit sistemi','Mid-level sideways stick scenario','Scénario de bâton latéral à hauteur moyenne','Seitliches Stockszenario auf mittlerer Höhe'],
    ['Yukarıdan Aşağı Sopa ile Vuruş (sopa-180)','Downward stick scenario (180)','Scénario de bâton descendant (180)','Stockszenario von oben nach unten (180)'],
    ['Sopa Saldırılarında Orta Seviye (sopa-90)','Mid-level stick scenario (90)','Scénario de bâton à hauteur moyenne (90)','Stockszenario auf mittlerer Höhe (90)'],
    ['Saldırgan Sopayı Tutarsa','When an attacker holds a stick','Quand un agresseur tient un bâton','Wenn ein Angreifer einen Stock hält'],
    ['Sopa Çalışma Sonrası Isınma Teknikleri','Warm-up techniques after stick work','Échauffement après le travail au bâton','Aufwärmübungen nach dem Stocktraining'],
    ['Saldırgan Bacaklara Sopa ile Vuruş Yaparsa?','Stick threat to the legs','Menace au bâton visant les jambes','Stockbedrohung der Beine'],
    ['Saldırgan Sopa ile Yerde Saldırı Yaparsa?','Stick threat on the ground','Menace au bâton au sol','Stockbedrohung am Boden'],
    ['Bıçak Saldırılarında Mesafe Ve Blok Ayarlanması','Distance and blocks in knife-threat scenarios','Distance et blocages face à une menace au couteau','Abstand und Blocken bei Messerbedrohung'],
    ['Saldırgan Tek Elle Tutarak Bıçak Saldırısı Yapması','Knife threat while being held','Menace au couteau avec saisie','Messerbedrohung beim Festhalten'],
    ['Saldırgan Yerde Bıçak Saldırısı Yaparsa?','Knife-threat scenario on the ground','Menace au couteau au sol','Messerbedrohung am Boden'],
    ['Havlu ve Uygun Materyaller ile Savunma','Defence using a towel and suitable materials','Défense avec une serviette et du matériel adapté','Verteidigung mit Handtuch und geeigneten Materialien'],
    ['Kemer İle Savunma','Defence using a belt','Défense avec une ceinture','Verteidigung mit einem Gürtel'],
    ['Çanta Kap-Kaç Olayları','Bag-snatching situations','Situations de vol de sac à l’arraché','Situationen mit Handtaschenraub'],
    ['BOB Krav Maga 01 – Isınma','BOB Krav Maga 01 – Warm-up','BOB Krav Maga 01 – Échauffement','BOB Krav Maga 01 – Aufwärmen'],
    ['BOB Krav Maga 02 – Güneşe Bakmak','BOB Krav Maga 02 – Looking at the sun','BOB Krav Maga 02 – Regarder le soleil','BOB Krav Maga 02 – Zur Sonne schauen'],
    ['BOB Krav Maga 03 – Yumruk Atmak','BOB Krav Maga 03 – Punching','BOB Krav Maga 03 – Coups de poing','BOB Krav Maga 03 – Faustschläge'],
    ['BOB Krav Maga 04 – Hammer Fist','BOB Krav Maga 04 – Hammer fist','BOB Krav Maga 04 – Frappe en marteau','BOB Krav Maga 04 – Hammerfaust'],
    ['BOB Krav Maga 05 – Dirsek Teknikleri','BOB Krav Maga 05 – Elbow techniques','BOB Krav Maga 05 – Techniques de coude','BOB Krav Maga 05 – Ellbogentechniken'],
    ['BOB Krav Maga 06 – Tamamlama','BOB Krav Maga 06 – Completion','BOB Krav Maga 06 – Finalisation','BOB Krav Maga 06 – Abschluss'],
    ['BOB Krav Maga 07 – Tekme Atmak','BOB Krav Maga 07 – Kicking','BOB Krav Maga 07 – Coups de pied','BOB Krav Maga 07 – Tritte'],
    ['BOB Krav Maga 08 – Diz Vuruşları','BOB Krav Maga 08 – Knee strikes','BOB Krav Maga 08 – Coups de genou','BOB Krav Maga 08 – Kniestöße'],
    ['BOB Krav Maga 09 – Oyunlar','BOB Krav Maga 09 – Games','BOB Krav Maga 09 – Jeux','BOB Krav Maga 09 – Spiele'],
    ['BOB Krav Maga 10 – Refleks Çalışmaları','BOB Krav Maga 10 – Reflex drills','BOB Krav Maga 10 – Exercices de réflexes','BOB Krav Maga 10 – Reflexübungen'],
    ['BOB Krav Maga 11 – Odaklanma','BOB Krav Maga 11 – Focus','BOB Krav Maga 11 – Concentration','BOB Krav Maga 11 – Konzentration'],
    ['BOB Krav Maga 12 – Part 2','BOB Krav Maga 12 – Part 2','BOB Krav Maga 12 – Partie 2','BOB Krav Maga 12 – Teil 2']
  ];
  lessonRows.forEach(([tr,en,fr,de])=>{extra[tr]=[en,fr,de]});
  const names=['tr','en','fr','de'], originals=new WeakMap(), originalAttrs=new WeakMap();
  let language='tr', dict={}, busy=false;
  const nav=document.querySelector('.kmt-nav-inner');
  if (!nav) return;
  const bar=document.createElement('div'); bar.id='academy-language'; bar.setAttribute('translate','no');
  bar.style.cssText='display:flex;gap:3px;align-items:center;flex-shrink:0';
  const style=document.createElement('style');style.textContent='#academy-language select{display:none}@media(max-width:1050px){#academy-language button{display:none}#academy-language select{display:block}}';document.head.appendChild(style);
  const langSelect=document.createElement('select');langSelect.setAttribute('aria-label','Language / Dil');langSelect.style.cssText='font:700 11px Arial;color:#ddd;background:#151719;border:1px solid #37393c;border-radius:5px;min-height:36px;padding:4px';
  names.forEach(code=>{const b=document.createElement('button');b.type='button';b.textContent=code.toUpperCase();b.setAttribute('aria-label',({tr:'Türkçe',en:'English',fr:'Français',de:'Deutsch'})[code]);b.style.cssText='font:700 11px Arial;color:#ddd;background:#151719;border:1px solid #37393c;border-radius:5px;min-height:30px;padding:4px 6px;cursor:pointer';b.addEventListener('click',()=>select(code));bar.appendChild(b)});
  names.forEach(code=>{const o=document.createElement('option');o.value=code;o.textContent=code.toUpperCase();langSelect.appendChild(o)});langSelect.addEventListener('change',()=>select(langSelect.value));bar.appendChild(langSelect);
  nav.appendChild(bar);
  const norm=s=>s.replace(/\s+/g,' ').trim();
  const extraKeys=Object.keys(extra).sort((a,b)=>b.length-a.length);
  function translate(value){
    const i=names.indexOf(language)-1, clean=norm(value);
    if(language==='tr')return value;
    let result=(extra[clean]||dict[clean]||[])[i];
    if(result!==undefined)return (value.match(/^\s*/)||[''])[0]+result+(value.match(/\s*$/)||[''])[0];
    if(/^\d+ video$/.test(clean))return clean.replace(/video$/,({en:'videos',fr:'vidéos',de:'Videos'})[language]);
    if(clean.includes(' · ')){
      const parts=clean.split(' · '), converted=parts.map(part=>(extra[part]||dict[part]||[])[i]??part);
      if(converted.some((part,j)=>part!==parts[j]))return converted.join(' · ');
    }
    for(const key of extraKeys){
      if(!clean.includes(key))continue;
      const at=clean.indexOf(key), before=clean.slice(0,at), after=clean.slice(at+key.length);
      if(!/^(?:✓\s*)?(?:\d+\.\s*)?$/.test(before)||!/^(?:\s*(?:\d+\s*video|\(\d+\)|·.*|▶.*|—.*))?$/.test(after))continue;
      const suffix=after.replace(/giriş gerekli/g,({en:'sign-in required',fr:'connexion requise',de:'Anmeldung erforderlich'})[language]).replace(/\bvideo\b/g,({en:'videos',fr:'vidéos',de:'Videos'})[language]);
      result=before+extra[key][i]+suffix;
      return result;
    }
    return value;
  }
  function apply(){
    if(busy)return;busy=true;observer.disconnect();
    const walk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);let n;
    while((n=walk.nextNode())){
      const p=n.parentElement;if(!p||p.closest('script,style,noscript,textarea,option,#academy-language,[translate=no]'))continue;
      let old=originals.get(n), current=n.nodeValue;
      if(!old||current!==old.last)old={original:current,last:current};
      n.nodeValue=translate(old.original);
      old.last=n.nodeValue;originals.set(n,old);
    }
    for(const el of document.querySelectorAll('[aria-label],[placeholder],[title],[alt]')){
      if(el.closest('#academy-language,[translate=no]'))continue;
      let attrs=originalAttrs.get(el)||{};
      for(const key of ['aria-label','placeholder','title','alt']){
        if(!el.hasAttribute(key))continue;
        const current=el.getAttribute(key);let old=attrs[key];
        if(!old||old.last!==current)old={original:current,last:current};
        const updated=translate(old.original);if(updated!==current)el.setAttribute(key,updated);
        old.last=updated;attrs[key]=old;
      }
      originalAttrs.set(el,attrs);
    }
    document.documentElement.lang=language;
    Array.from(bar.querySelectorAll('button')).forEach((b,i)=>{b.setAttribute('aria-pressed',String(names[i]===language));b.style.background=names[i]===language?'#a51422':'#151719'});langSelect.value=language;
    observer.observe(document.body,{subtree:true,childList:true,characterData:true});busy=false;
  }
  function select(code){language=code;try{if(code==='tr')sessionStorage.removeItem('kmt-language');else sessionStorage.setItem('kmt-language',code)}catch(e){}apply()}
  const observer=new MutationObserver(()=>apply());
  let saved='tr';try{saved=sessionStorage.getItem('kmt-language')||'tr'}catch(e){}
  import('https://kravmaga.com.tr/assets/kmt-language-dictionary-20261206.mjs?v=20261229-bat').then(m=>{dict=m.default||{};select(names.includes(saved)?saved:'tr')}).catch(()=>select(names.includes(saved)?saved:'tr'));
})();
