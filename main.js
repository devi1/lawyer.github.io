// Нативный JS — рендер лендинга адвоката без фреймворков.

const ICONS = {
  scale: '<path d="m16 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="m2 16 3-8 3 8c-.87.65-1.92 1-3 1s-2.13-.35-3-1Z"/><path d="M7 21h10"/><path d="M12 3v18"/><path d="M3 7h2c2 0 5-1 7-2 2 1 5 2 7 2h2"/>',
  shield: '<path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/>',
  gavel: '<path d="m14.5 12.5-8 8a2.12 2.12 0 1 1-3-3l8-8"/><path d="m16 16 6-6"/><path d="m8 8 6-6"/><path d="m9 7 8 8"/><path d="m21 11-8-8"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>',
  building: '<path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z"/><path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2"/><path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2"/><path d="M10 6h4"/><path d="M10 10h4"/><path d="M10 14h4"/><path d="M10 18h4"/>',
  file: '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><path d="M10 9H8"/><path d="M16 13H8"/><path d="M16 17H8"/>',
  clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
  phone: '<path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.68 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.32 1.85.55 2.81.68A2 2 0 0 1 22 16.92Z"/>',
  pin: '<path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
  arrow: '<path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>',
  star: '<path d="M12 2 15.09 8.26 22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14l-5-4.87 6.91-1.01L12 2z"/>',
};

const icon = (name, cls = "icon") =>
  `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]}</svg>`;

const practices = [
  { icon: "gavel", title: "Уголовные дела", text: "Защита на всех стадиях: от доследственной проверки и задержания до апелляции и кассации." },
  { icon: "shield", title: "ДТП и несчастные случаи", text: "Доказывание обстоятельств происшествия, возмещение вреда здоровью и материального ущерба." },
  { icon: "scale", title: "Гражданские споры", text: "Договоры, взыскание долгов, недвижимость, наследство, защита чести и деловой репутации." },
  { icon: "users", title: "Семейные дела", text: "Расторжение брака, раздел имущества, алименты, определение места жительства детей." },
  { icon: "building", title: "Бизнес и налоги", text: "Сопровождение проверок, споры с государственными органами, корпоративные конфликты." },
  { icon: "file", title: "Административные дела", text: "Обжалование протоколов и постановлений, представительство в судах и госорганах." },
];

const steps = [
  { n: "01", title: "Звонок в любое время", text: "Связь круглосуточно — в том числе при срочном задержании." },
  { n: "02", title: "Анализ ситуации", text: "Изучаем документы, оцениваем перспективы и риски дела честно." },
  { n: "03", title: "Стратегия защиты", text: "Определяем план действий, сроки и стоимость до начала работы." },
  { n: "04", title: "Работа до результата", text: "Сопровождение в органах и судах всех инстанций." },
];

const reviews = [
  { text: "Хочу выразить огромную благодарность адвокату Ильясову Нурмахану Асановичу за оперативную и высококвалифицированную юридическую помощь, за профессионализм, ответственность и добросовестность!", reply: "Большое спасибо!" },
  { text: "От несчастных случаев, увы, никто не застрахован. Тем не менее, нам посчастливилось обратиться к Нурмахану Асановичу. Без Вас нам бы ничего не удалось доказать. Настоящий профессионал.", reply: "Благодарю!" },
  { text: "Благодаря таким людям, как он, понимаешь, каким должен быть профессионал своего дела! Успехов Вам и как можно больше побед в Ваших нелёгких делах!", reply: "Спасибо!" },
];

const stats = [
  { k: "4,6 / 5", v: "оценка клиентов" },
  { k: "24/7", v: "связь без выходных" },
  { k: "Астана", v: "суды всех инстанций" },
];

const advantages = [
  "Личное ведение дела — без передачи помощникам",
  "Честная оценка перспектив до заключения соглашения",
  "Выезд к доверителю и связь в любое время суток",
];

const PHONE = "+77000000000";

const template = () => `
  <header class="site">
    <nav class="wrap">
      <a class="brand" href="#top">${icon("scale")}<span>Нурмахан Ильясов</span></a>
      <div class="navlinks">
        <a href="#practice">Практика</a>
        <a href="#about">Об адвокате</a>
        <a href="#reviews">Отзывы</a>
      </div>
      <a class="btn btn-primary btn-sm" href="#contact">Консультация</a>
    </nav>
  </header>

  <section class="hero" id="top">
    <img src="./assets/law-hero.jpg" alt="Кабинет адвоката с юридической библиотекой и настольной лампой" width="1920" height="1088" />
    <div class="overlay" aria-hidden="true"></div>
    <div class="wrap">
      <p class="badge">${icon("clock", "icon icon-sm")} Круглосуточно · Астана</p>
      <h1>Адвокат, который берёт дело <span class="accent">до результата</span></h1>
      <p class="lede">Нурмахан Асанович Ильясов — защита по уголовным, гражданским и административным делам в Астане. Честная оценка перспектив с первой консультации.</p>
      <div class="hero-actions">
        <a class="btn btn-primary" href="#contact">Получить консультацию</a>
        <a class="btn btn-outline" href="#practice">Направления работы</a>
      </div>
      <dl class="stats">
        ${stats.map((s) => `<div><dt>${s.k}</dt><dd>${s.v}</dd></div>`).join("")}
      </dl>
    </div>
  </section>

  <section id="practice" class="wrap section-pad reveal">
    <p class="eyebrow">Практика</p>
    <h2 class="title">Направления, по которым можно обратиться</h2>
    <div class="grid-cards">
      ${practices
        .map(
          (p) => `<article>${icon(p.icon, "icon icon-lg")}<h3>${p.title}</h3><p>${p.text}</p></article>`
        )
        .join("")}
    </div>
  </section>

  <section id="about" class="band reveal">
    <div class="wrap about">
      <img src="./assets/lawyer.jpg" alt="Адвокат Нурмахан Ильясов" loading="lazy" width="912" height="1104" />
      <div>
        <p class="eyebrow">Об адвокате</p>
        <h2 class="title">Ильясов Нурмахан Асанович</h2>
        <p class="muted" style="margin-top:1.5rem">Практикующий адвокат в Астане. Работает с делами, где важна скорость реакции и внимание к деталям: от уголовной защиты и происшествий до сложных гражданских споров. Клиенты отмечают оперативность, ответственность и добросовестность в работе.</p>
        <ul>
          ${advantages
            .map((line) => `<li>${icon("arrow", "icon icon-sm")}<span>${line}</span></li>`)
            .join("")}
        </ul>
      </div>
    </div>
  </section>

  <section class="wrap section-pad reveal">
    <h2 class="title">Как строится работа</h2>
    <div class="steps">
      ${steps
        .map((s) => `<div><span>${s.n}</span><h3>${s.title}</h3><p>${s.text}</p></div>`)
        .join("")}
    </div>
  </section>

  <section id="reviews" class="band section-pad reveal">
    <div class="wrap">
      <div class="reviews-head">
        <div>
          <p class="eyebrow">Отзывы</p>
          <h2 class="title">4,6 из 5 по оценкам клиентов</h2>
        </div>
        <div class="stars">${Array.from({ length: 5 }, () => icon("star", "")).join("")}</div>
      </div>
      <div class="reviews">
        ${reviews
          .map(
            (r) => `<figure><blockquote>«${r.text}»</blockquote><figcaption>Ответ адвоката: <span class="accent">${r.reply}</span></figcaption></figure>`
          )
          .join("")}
      </div>
    </div>
  </section>

  <section id="contact" class="cta">
    <img src="./assets/law-detail.jpg" alt="Подписание юридических документов рядом с весами правосудия" loading="lazy" width="1200" height="800" />
    <div class="overlay" aria-hidden="true"></div>
    <div class="wrap">
      <h2>Расскажите о ситуации — оценю перспективы честно</h2>
      <p>Первичная консультация по телефону в любое время суток. Чем раньше подключается адвокат, тем больше вариантов защиты.</p>
      <div class="cta-actions">
        <a class="btn btn-primary" href="tel:${PHONE}">${icon("phone", "icon icon-sm")} Позвонить адвокату</a>
        <a class="btn btn-outline" href="https://wa.me/${PHONE.replace("+", "")}" target="_blank" rel="noopener noreferrer">Написать в WhatsApp</a>
      </div>
    </div>
  </section>

  <footer class="site">
    <div class="wrap">
      <p class="name">Адвокат Нурмахан Ильясов</p>
      <p>${icon("pin", "icon icon-sm")} Астана, Казахстан</p>
      <p>${icon("clock", "icon icon-sm")} Приём обращений круглосуточно</p>
    </div>
  </footer>
`;

function enhance() {
  // Плавный скролл по якорям
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (!target) return;
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  // Появление секций при скролле
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

document.getElementById("app").innerHTML = template();
enhance();