import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  fr: {
    translation: {
      navbar: {
        about: "Parcours",
        portfolio: "Projets",
        services: "Services",
        formation: "Formation",
        skills: "Compétences",
        contact: "Contact",
      },
      header: {
        eyebrow: "Elena Novikova · Nice, et en ligne partout où l'on parle français ou russe",
        title1: "Je fais des sites pour les gens qui vivent ",
        title2: "entre deux langues.",
        subtitle:
          "Développeuse front-end et professeure de français. Je sais ce que c'est d'arriver quelque part et de ne pas comprendre un formulaire, un menu, un bouton. Alors je construis des interfaces claires, en français et en russe, qu'on comprend du premier coup — même un dimanche soir, sur un téléphone, entre deux démarches.",
        projectsButton: "Voir Voilon, mon produit",
        contactButton: "Discuter d'un projet",
        imageAlt: "Elena Novikova à Londres, écharpe rouge, Big Ben et la Tamise derrière elle",
        niceAlt: "Elena Novikova au-dessus de Nice, la ville et la mer derrière elle",
        badge: "En production, pas en maquette",
        stats: [
          { value: "170+", label: "leçons Voilon en ligne" },
          { value: "A0 → C2", label: "un parcours complet" },
          { value: "FR · RU", label: "deux langues, sans traduction mot à mot" },
          { value: "Nice", label: "et en remote, où que vous soyez" },
        ],
      },
      aboutme: {
        kicker: "Parcours",
        title: "Pas une ligne droite. Et c'est tant mieux.",
        intro:
          "La plupart des développeurs commencent par le code. Moi, j'ai commencé par expliquer le subjonctif à des gens qui venaient d'arriver en France. Ça change la façon de construire un site : on pense d'abord à la personne perdue devant l'écran, ensuite seulement aux jolis boutons.",
        steps: [
          {
            period: "D'abord",
            title: "Enseigner le français",
            text: "Professeure pour russophones, enfants et adultes : école, DELF, citoyenneté, vie quotidienne. J'y ai appris à découper ce qui est compliqué en morceaux qu'on peut avaler — exactement ce qu'un bon site doit faire.",
          },
          {
            period: "2023 — 2024",
            title: "Apprendre le métier, pour de vrai",
            text: "Formation Intégrateur développeur web chez OpenClassrooms, titre professionnel de niveau 5. Douze projets, des maquettes Figma à une application bancaire en React et Redux. Ils sont plus bas, étiquetés honnêtement comme projets de formation.",
          },
          {
            period: "Ensuite",
            title: "Des sites pour de vrais clients",
            text: "Un institut de beauté qui avait besoin de rendez-vous en ligne et d'être trouvé sur Google. Pas de grande théorie : des pages claires, un bouton qui marche, et des clientes qui réservent sans téléphoner.",
          },
          {
            period: "Aujourd'hui",
            title: "Voilon, mon propre produit",
            text: "J'ai fondé et je construis Voilon, une plateforme bilingue pour apprendre le français : pédagogie, contenu, design, code, déploiement. Quand quelque chose casse, c'est mon téléphone qui sonne — c'est la meilleure école.",
          },
        ],
        principleTitle: "Mon test préféré",
        principle:
          "Est-ce qu'une élève qui débute, fatiguée, sur son téléphone, comprend cette page sans m'appeler ? Si oui, on peut publier. Si non, ce n'est pas elle le problème — c'est la page.",
      },
      projects: {
        kicker: "Projets",
        title: "Ce que j'ai construit, et pourquoi",
        featuredLabel: "Projet phare · mon produit",
        voilonTitle: "Voilon — le français, naturellement",
        voilonTagline: "Mon produit, pas un exercice.",
        voilonProblemTitle: "Le problème",
        voilonProblem:
          "Mes élèves russophones étaient coincés entre une grammaire française expliquée… en français, et des applis qui traduisent mot à mot sans jamais expliquer pourquoi « je voudrais » n'est pas « donnez-moi ».",
        voilonBuiltTitle: "Ce que j'ai construit",
        voilonBuilt:
          "Une plateforme bilingue A0–C2 : 170+ leçons en ligne, grammaire avec tableaux « de quoi c'est composé », vocabulaire, dictées, boutons Écouter qui parlent vraiment sur téléphone, comptes utilisateurs et progression sauvegardée, parcours de pratique DELF et préparation au collège.",
        voilonRoleTitle: "Mon rôle",
        voilonRole:
          "Fondatrice : pédagogie, contenu des leçons, design, code et mise en ligne. Je relis chaque version, je teste sur un vrai téléphone, et je corrige ce que mes élèves me signalent.",
        voilonButton: "Ouvrir Voilon",
        voilonMockLesson: "Leçon · Je voudrais un café",
        voilonMockFr: "Bonjour Madame, je voudrais un café allongé, s'il vous plaît.",
        voilonMockRu: "Здравствуйте! Я хотел бы американо, пожалуйста.",
        voilonMockWhy: "Pourquoi pas « donnez-moi » ? En France, ça sonne comme un ordre.",
        voilonMockListen: "Écouter",
        clientLabel: "Client",
        svetlanaTitle: "Svetlana Studio",
        svetlanaDesc:
          "Site d'un institut de beauté : prestations lisibles, prise de rendez-vous intégrée via Setmore, référencement local pour être trouvée par les clientes du quartier, pas seulement par Google.",
        svetlanaAlt: "Aperçu du site Svetlana Studio",
        archiveTitle: "Là où j'ai appris",
        archiveText:
          "Projets de formation OpenClassrooms. Je les garde visibles parce qu'ils montrent le chemin — mais je ne les déguise pas en missions clients.",
        formationBadge: "Formation",
        github: "Code sur GitHub",
        demoSite: "Voir le site",
        items: [
          {
            title: "Kasa",
            desc: "Location de logements en React : fiches, carrousel, accordéons, à partir d'une maquette Figma.",
            tech: "React · Sass · Figma",
            githubLink: "https://github.com/ElenaTrif/kasa",
          },
          {
            title: "Argent Bank",
            desc: "Front d'une application bancaire : connexion, profil modifiable, API documentée avec Swagger.",
            tech: "React · Redux · API",
            githubLink: "https://github.com/ElenaTrif/ArgentBank",
          },
          {
            title: "Sophie Bluel",
            desc: "Portfolio d'architecte en JavaScript pur : filtres, modale d'ajout de projets, connexion admin.",
            tech: "JavaScript · Node.js",
            githubLink: "https://github.com/ElenaTrif/Portfolio-architecte-sophie-bluel",
          },
          {
            title: "Nina Carducci",
            desc: "Portfolio de photographe optimisé : SEO, accessibilité et performances passés au crible de Lighthouse.",
            tech: "SEO · Lighthouse · Accessibilité",
            githubLink: "https://github.com/ElenaTrif/ninacarducci",
          },
          {
            title: "OhMyFood",
            desc: "Menus de restaurants en HTML et Sass, animations CSS soignées, pensée mobile d'abord.",
            tech: "HTML · Sass · Animations",
            githubLink: "https://github.com/ElenaTrif/ohmyfood",
          },
          {
            title: "Print It",
            desc: "Site d'imprimerie avec carrousel JavaScript : bannières qui défilent, points de navigation, flèches.",
            tech: "JavaScript · HTML · CSS",
            githubLink: "https://github.com/ElenaTrif/print-it",
            websiteLink: "https://print-it-two.vercel.app",
          },
        ],
      },
      services: {
        kicker: "Services",
        title: "Ce que je peux faire pour vous",
        items: [
          {
            title: "Un site vitrine qui parle à vos clients",
            text: "En français, en russe, ou les deux. Pour instituts, professeurs, artisans et petites entreprises à Nice et ailleurs : prestations, rendez-vous, fiche Google et Maps, et des textes relus dans les deux langues — pas traduits mot à mot par une machine.",
            points: ["Pages services claires", "Rendez-vous en ligne", "Google Business Profile"],
          },
          {
            title: "Une plateforme, des cours, un espace membre",
            text: "Leçons, comptes utilisateurs, progression, audio, exercices qui se corrigent tout seuls. Ce que j'ai construit pour Voilon, je peux le construire pour votre formation — avec la pédagogie en plus du code.",
            points: ["Comptes et progression", "Audio et exercices", "Contenu bilingue FR / RU"],
          },
          {
            title: "Une refonte sans tout casser",
            text: "Site lent, illisible sur mobile, invisible sur Google ? Je fais un audit honnête, on garde ce qui marche, on refait le reste. Vitesse, accessibilité, référencement technique — et un site que vous osez enfin envoyer à vos clients.",
            points: ["Audit honnête d'abord", "Mobile et vitesse", "SEO technique"],
          },
        ],
        processTitle: "Comment on travaille ensemble",
        process: [
          { title: "On parle", text: "30 minutes, en français ou en russe. Vous m'expliquez votre activité, je pose des questions bêtes — ce sont souvent les bonnes." },
          { title: "Je propose", text: "Une maquette, un périmètre clair et un prix fixe. Pas de surprise à la fin, pas de « ça dépend » éternel." },
          { title: "Vous voyez avancer", text: "Un lien de prévisualisation dès le début. Vous cliquez, vous commentez, j'ajuste. On ne découvre pas le site le jour de la livraison." },
          { title: "Mise en ligne, et après", text: "Je publie, je vérifie sur un vrai téléphone, et je vous montre comment modifier vos textes. Vous n'êtes pas prisonnier de votre site." },
        ],
      },
      formation: {
        integrateur: "Intégrateur développeur web",
        openclassroomsAlt: "Logo OpenClassrooms",
        openclassrooms: "OpenClassrooms",
        description: "Formation en ligne, titre professionnel de niveau 5. Cliquez pour voir le diplôme.",
        dates: "Juillet 2023 — mai 2024",
      },
      skills: {
        kicker: "Compétences",
        title: "Mes outils, par usage — pas par logo",
        groups: [
          {
            title: "Construire l'interface",
            text: "React, Next.js, JavaScript, HTML, CSS, Sass, Tailwind CSS, NextUI. Des pages rapides, lisibles sur un petit téléphone comme sur un grand écran.",
          },
          {
            title: "Faire vivre un produit",
            text: "Supabase (comptes, base de données, règles d'accès), Vercel, GitHub et pull requests relues avant publication. C'est la pile qui fait tourner Voilon tous les jours.",
          },
          {
            title: "Contenu et pédagogie",
            text: "Sites bilingues FR / RU avec i18n, SEO technique et local, accessibilité, audio Web Speech pour les boutons Écouter, et des textes écrits pour des humains fatigués — pas pour des robots.",
          },
          {
            title: "Travailler proprement",
            text: "Figma pour les maquettes, Postman et Swagger pour les API, Redux quand l'état devient sérieux, Node.js et MongoDB côté coulisses.",
          },
        ],
      },
      contact: {
        kicker: "Contact",
        title: "Un site à faire, à refaire, ou juste une question ?",
        text: "Écrivez-moi en français ou en russe, comme vous êtes le plus à l'aise. Dites-moi en deux phrases ce que vous faites et ce qui vous bloque — je réponds personnellement, pas un robot, pas un formulaire qui part dans le vide.",
        whatsapp: "WhatsApp",
        telegram: "Telegram",
        email: "Email",
        github: "GitHub",
      },
      footer: {
        rightsReserved: "Tous droits réservés.",
        made: "Conçu et codé à Nice, entre deux leçons de français.",
      },
    },
  },
  ru: {
    translation: {
      navbar: {
        about: "Мой путь",
        portfolio: "Проекты",
        services: "Услуги",
        formation: "Образование",
        skills: "Навыки",
        contact: "Контакты",
      },
      header: {
        eyebrow: "Елена Новикова · Ницца, и онлайн — везде, где говорят по-французски или по-русски",
        title1: "Я делаю сайты для людей, которые живут ",
        title2: "между двумя языками.",
        subtitle:
          "Фронтенд-разработчик и преподаватель французского. Я знаю, каково это — приехать в новую страну и не понимать формуляр, меню, кнопку. Поэтому я делаю понятные интерфейсы на французском и русском, в которых разбираются с первого раза — даже в воскресенье вечером, с телефона, между делами в администрации.",
        projectsButton: "Посмотреть Voilon — мой продукт",
        contactButton: "Обсудить проект",
        imageAlt: "Елена Новикова в Лондоне, красный шарф, за спиной Биг-Бен и Темза",
        niceAlt: "Елена Новикова над Ниццей, за спиной город и море",
        badge: "Работает в проде, а не в макете",
        stats: [
          { value: "170+", label: "уроков Voilon уже онлайн" },
          { value: "A0 → C2", label: "полный путь по уровням" },
          { value: "FR · RU", label: "два языка, без дословного перевода" },
          { value: "Ницца", label: "и удалённо, где бы вы ни были" },
        ],
      },
      aboutme: {
        kicker: "Мой путь",
        title: "Не по прямой. И слава богу.",
        intro:
          "Большинство разработчиков начинают с кода. Я начала с того, что объясняла subjonctif людям, которые только что приехали во Францию. Это меняет подход к сайтам: сначала думаешь о человеке, который растерялся перед экраном, и только потом — о красивых кнопках.",
        steps: [
          {
            period: "Сначала",
            title: "Учить французскому",
            text: "Преподаватель для русскоязычных, детей и взрослых: школа, DELF, гражданство, обычная жизнь. Там я научилась резать сложное на кусочки, которые можно проглотить, — ровно то, что должен делать хороший сайт.",
          },
          {
            period: "2023 — 2024",
            title: "Освоить профессию по-настоящему",
            text: "Обучение Intégrateur développeur web в OpenClassrooms, профессиональный диплом уровня 5. Двенадцать проектов — от макетов Figma до банковского приложения на React и Redux. Они ниже, честно помечены как учебные.",
          },
          {
            period: "Потом",
            title: "Сайты для настоящих клиентов",
            text: "Институт красоты, которому нужны были онлайн-запись и видимость в Google. Никакой большой теории: понятные страницы, работающая кнопка — и клиентки записываются, не звоня.",
          },
          {
            period: "Сейчас",
            title: "Voilon — мой собственный продукт",
            text: "Я основала и строю Voilon, двуязычную платформу французского: методика, содержание, дизайн, код, публикация. Когда что-то ломается, звонят мне — лучшая школа из возможных.",
          },
        ],
        principleTitle: "Мой любимый тест",
        principle:
          "Поймёт ли эту страницу начинающая ученица, уставшая, с телефона, не звоня мне? Если да — публикуем. Если нет, проблема не в ней. Проблема в странице.",
      },
      projects: {
        kicker: "Проекты",
        title: "Что я построила — и зачем",
        featuredLabel: "Главный проект · мой продукт",
        voilonTitle: "Voilon — французский естественно",
        voilonTagline: "Мой продукт, а не учебное задание.",
        voilonProblemTitle: "Проблема",
        voilonProblem:
          "Мои русскоязычные ученики застревали между французской грамматикой, объяснённой… по-французски, и приложениями, которые переводят дословно и никогда не объясняют, почему «je voudrais» — это не «donnez-moi».",
        voilonBuiltTitle: "Что я построила",
        voilonBuilt:
          "Двуязычную платформу A0–C2: 170+ уроков онлайн, грамматику с таблицами «из чего состоит», словарь, диктанты, кнопки Écouter, которые действительно звучат на телефоне, аккаунты и сохраняемый прогресс, треки практики DELF и подготовку к collège.",
        voilonRoleTitle: "Моя роль",
        voilonRole:
          "Основатель: методика, содержание уроков, дизайн, код и публикация. Я проверяю каждую версию, тестирую на настоящем телефоне и исправляю то, о чём пишут ученики.",
        voilonButton: "Открыть Voilon",
        voilonMockLesson: "Урок · Je voudrais un café",
        voilonMockFr: "Bonjour Madame, je voudrais un café allongé, s'il vous plaît.",
        voilonMockRu: "Здравствуйте! Я хотел бы американо, пожалуйста.",
        voilonMockWhy: "Почему не «donnez-moi»? Во Франции это звучит как приказ.",
        voilonMockListen: "Écouter",
        clientLabel: "Клиент",
        svetlanaTitle: "Svetlana Studio",
        svetlanaDesc:
          "Сайт института красоты: понятные услуги, онлайн-запись через Setmore и локальное продвижение, чтобы находили клиентки из района, а не только Google.",
        svetlanaAlt: "Превью сайта Svetlana Studio",
        archiveTitle: "Там, где я училась",
        archiveText:
          "Учебные проекты OpenClassrooms. Оставляю их видимыми — они показывают путь. Но не выдаю их за клиентские заказы.",
        formationBadge: "Учебный проект",
        github: "Код на GitHub",
        demoSite: "Посмотреть сайт",
        items: [
          {
            title: "Kasa",
            desc: "Аренда жилья на React: карточки, карусель, аккордеоны — по макету Figma.",
            tech: "React · Sass · Figma",
            githubLink: "https://github.com/ElenaTrif/kasa",
          },
          {
            title: "Argent Bank",
            desc: "Фронтенд банковского приложения: вход, редактируемый профиль, API с документацией Swagger.",
            tech: "React · Redux · API",
            githubLink: "https://github.com/ElenaTrif/ArgentBank",
          },
          {
            title: "Sophie Bluel",
            desc: "Портфолио архитектора на чистом JavaScript: фильтры, модальное окно добавления работ, вход администратора.",
            tech: "JavaScript · Node.js",
            githubLink: "https://github.com/ElenaTrif/Portfolio-architecte-sophie-bluel",
          },
          {
            title: "Nina Carducci",
            desc: "Портфолио фотографа после оптимизации: SEO, доступность и скорость под лупой Lighthouse.",
            tech: "SEO · Lighthouse · Доступность",
            githubLink: "https://github.com/ElenaTrif/ninacarducci",
          },
          {
            title: "OhMyFood",
            desc: "Меню ресторанов на HTML и Sass, аккуратные CSS-анимации, сначала мобильная версия.",
            tech: "HTML · Sass · Анимации",
            githubLink: "https://github.com/ElenaTrif/ohmyfood",
          },
          {
            title: "Print It",
            desc: "Сайт типографии с каруселью на JavaScript: листающиеся баннеры, точки навигации, стрелки.",
            tech: "JavaScript · HTML · CSS",
            githubLink: "https://github.com/ElenaTrif/print-it",
            websiteLink: "https://print-it-two.vercel.app",
          },
        ],
      },
      services: {
        kicker: "Услуги",
        title: "Что я могу сделать для вас",
        items: [
          {
            title: "Сайт-визитка, который говорит с вашими клиентами",
            text: "По-французски, по-русски или на двух языках. Для салонов, преподавателей, мастеров и малого бизнеса в Ницце и не только: услуги, онлайн-запись, карточка Google и карты, а тексты вычитаны на обоих языках — не переведены машиной дословно.",
            points: ["Понятные страницы услуг", "Онлайн-запись", "Google Business Profile"],
          },
          {
            title: "Платформа, курсы, личный кабинет",
            text: "Уроки, аккаунты, прогресс, аудио, упражнения с автопроверкой. То, что я построила для Voilon, могу построить для вашего обучения — с методикой в придачу к коду.",
            points: ["Аккаунты и прогресс", "Аудио и упражнения", "Контент FR / RU"],
          },
          {
            title: "Переделка без «всё снести»",
            text: "Сайт медленный, на телефоне нечитаемый, в Google невидимый? Сначала честный аудит: оставляем то, что работает, переделываем остальное. Скорость, доступность, техническое SEO — и сайт, который наконец не стыдно отправить клиентам.",
            points: ["Сначала честный аудит", "Мобильная версия и скорость", "Техническое SEO"],
          },
        ],
        processTitle: "Как мы работаем вместе",
        process: [
          { title: "Разговариваем", text: "30 минут, по-французски или по-русски. Вы рассказываете о своём деле, я задаю глупые вопросы — они обычно самые нужные." },
          { title: "Я предлагаю", text: "Макет, понятный объём работ и фиксированная цена. Без сюрпризов в конце и вечного «это зависит»." },
          { title: "Вы видите процесс", text: "Ссылка на предпросмотр с самого начала. Вы кликаете, комментируете, я поправляю. Сайт не становится сюрпризом в день сдачи." },
          { title: "Публикация — и дальше", text: "Публикую, проверяю на настоящем телефоне и показываю, как менять тексты самому. Вы не заложник собственного сайта." },
        ],
      },
      formation: {
        integrateur: "Разработчик веб-интерфейсов",
        openclassroomsAlt: "Логотип OpenClassrooms",
        openclassrooms: "OpenClassrooms",
        description: "Онлайн-обучение, профессиональный диплом уровня 5. Нажмите, чтобы посмотреть диплом.",
        dates: "Июль 2023 — май 2024",
      },
      skills: {
        kicker: "Навыки",
        title: "Мои инструменты — по задачам, а не по логотипам",
        groups: [
          {
            title: "Собирать интерфейс",
            text: "React, Next.js, JavaScript, HTML, CSS, Sass, Tailwind CSS, NextUI. Быстрые страницы, читаемые и на маленьком телефоне, и на большом экране.",
          },
          {
            title: "Держать продукт живым",
            text: "Supabase (аккаунты, база данных, правила доступа), Vercel, GitHub и проверка pull request перед публикацией. Именно на этом каждый день работает Voilon.",
          },
          {
            title: "Контент и методика",
            text: "Двуязычные сайты FR / RU на i18n, техническое и локальное SEO, доступность, аудио Web Speech для кнопок Écouter и тексты для уставших людей — а не для роботов.",
          },
          {
            title: "Работать аккуратно",
            text: "Figma для макетов, Postman и Swagger для API, Redux, когда состояние становится серьёзным, Node.js и MongoDB за кулисами.",
          },
        ],
      },
      contact: {
        kicker: "Контакты",
        title: "Нужен сайт, переделка — или просто вопрос?",
        text: "Напишите по-французски или по-русски, как вам удобнее. Пара фраз о том, чем вы занимаетесь и что мешает, — отвечу лично я, а не робот и не форма, уходящая в пустоту.",
        whatsapp: "WhatsApp",
        telegram: "Telegram",
        email: "Email",
        github: "GitHub",
      },
      footer: {
        rightsReserved: "Все права защищены.",
        made: "Придумано и написано в Ницце, между уроками французского.",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "fr",
    lng: "fr",
    interpolation: { escapeValue: false },
    detection: {
      order: ["querystring", "cookie", "localStorage", "navigator", "htmlTag"],
      caches: ["localStorage", "cookie"],
    },
  });

export default i18n;
