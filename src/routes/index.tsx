import { createFileRoute } from "@tanstack/react-router";
import {
  Scale,
  ShieldCheck,
  Gavel,
  Users,
  Building2,
  FileText,
  Clock,
  Phone,
  MapPin,
  Star,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImg from "@/assets/law-hero.jpg";
import portraitImg from "@/assets/lawyer.jpg";
import detailImg from "@/assets/law-detail.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Адвокат в Астане — Нурмахан Ильясов | Защита 24/7" },
      {
        name: "description",
        content:
          "Адвокат Нурмахан Ильясов в Астане: уголовные, гражданские и административные дела, ДТП, возмещение вреда. Круглосуточная связь, рейтинг 4,6.",
      },
      { property: "og:title", content: "Адвокат Астана — Нурмахан Ильясов" },
      {
        property: "og:description",
        content:
          "Профессиональная юридическая защита в Астане. Уголовные и гражданские дела, ДТП, споры. Консультация круглосуточно.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const practices = [
  {
    icon: Gavel,
    title: "Уголовные дела",
    text: "Защита на всех стадиях: от доследственной проверки и задержания до апелляции и кассации.",
  },
  {
    icon: ShieldCheck,
    title: "ДТП и несчастные случаи",
    text: "Доказывание обстоятельств происшествия, возмещение вреда здоровью и материального ущерба.",
  },
  {
    icon: Scale,
    title: "Гражданские споры",
    text: "Договоры, взыскание долгов, недвижимость, наследство, защита чести и деловой репутации.",
  },
  {
    icon: Users,
    title: "Семейные дела",
    text: "Расторжение брака, раздел имущества, алименты, определение места жительства детей.",
  },
  {
    icon: Building2,
    title: "Бизнес и налоги",
    text: "Сопровождение проверок, споры с государственными органами, корпоративные конфликты.",
  },
  {
    icon: FileText,
    title: "Административные дела",
    text: "Обжалование протоколов и постановлений, представительство в судах и госорганах.",
  },
];

const steps = [
  { n: "01", title: "Звонок в любое время", text: "Связь круглосуточно — в том числе при срочном задержании." },
  { n: "02", title: "Анализ ситуации", text: "Изучаем документы, оцениваем перспективы и риски дела честно." },
  { n: "03", title: "Стратегия защиты", text: "Определяем план действий, сроки и стоимость до начала работы." },
  { n: "04", title: "Работа до результата", text: "Сопровождение в органах и судах всех инстанций." },
];

const reviews = [
  {
    text: "Хочу выразить огромную благодарность адвокату Ильясову Нурмахану Асановичу за оперативную и высококвалифицированную юридическую помощь, за профессионализм, ответственность и добросовестность!",
    reply: "Большое спасибо!",
  },
  {
    text: "От несчастных случаев, увы, никто не застрахован. Тем не менее, нам посчастливилось обратиться к Нурмахану Асановичу. Без Вас нам бы ничего не удалось доказать. Настоящий профессионал.",
    reply: "Благодарю!",
  },
  {
    text: "Благодаря таким людям, как он, понимаешь, каким должен быть профессионал своего дела! Успехов Вам и как можно больше побед в Ваших нелёгких делах!",
    reply: "Спасибо!",
  },
];

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-20">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <a href="#top" className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-accent" />
            <span className="font-[family-name:var(--font-display)] text-base font-semibold">
              Нурмахан Ильясов
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm text-muted-foreground md:flex">
            <a href="#practice" className="transition-colors hover:text-accent">
              Практика
            </a>
            <a href="#about" className="transition-colors hover:text-accent">
              Об адвокате
            </a>
            <a href="#reviews" className="transition-colors hover:text-accent">
              Отзывы
            </a>
          </div>
          <Button asChild size="sm" className="bg-accent text-accent-foreground hover:bg-accent/90">
            <a href="#contact">Консультация</a>
          </Button>
        </nav>
      </header>

      <section id="top" className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Кабинет адвоката с юридической библиотекой и настольной лампой"
          width={1920}
          height={1088}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-6 pb-24 pt-40 sm:pt-56">
          <p className="flex items-center gap-2 text-sm uppercase tracking-[0.3em] text-accent">
            <Clock className="h-4 w-4" /> Круглосуточно · Астана
          </p>
          <h1 className="mt-6 max-w-3xl text-4xl font-semibold leading-[1.1] sm:text-6xl">
            Адвокат, который берёт дело <span className="text-accent">до результата</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-muted-foreground">
            Нурмахан Асанович Ильясов — защита по уголовным, гражданским и административным делам в
            Астане. Честная оценка перспектив с первой консультации.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Button asChild size="lg" className="bg-accent px-8 text-accent-foreground hover:bg-accent/90">
              <a href="#contact">Получить консультацию</a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-transparent px-8 hover:bg-secondary"
            >
              <a href="#practice">Направления работы</a>
            </Button>
          </div>
          <dl className="mt-16 grid max-w-2xl grid-cols-2 gap-8 border-t border-border pt-8 sm:grid-cols-3">
            {[
              { k: "4,6 / 5", v: "оценка клиентов" },
              { k: "24/7", v: "связь без выходных" },
              { k: "Астана", v: "суды всех инстанций" },
            ].map((s) => (
              <div key={s.k}>
                <dt className="font-[family-name:var(--font-display)] text-2xl font-semibold text-accent">
                  {s.k}
                </dt>
                <dd className="mt-1 text-sm text-muted-foreground">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section id="practice" className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm uppercase tracking-[0.25em] text-accent">Практика</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold sm:text-4xl">
          Направления, по которым можно обратиться
        </h2>
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {practices.map((p) => (
            <article key={p.title} className="bg-card p-8 transition-colors hover:bg-secondary">
              <p.icon className="h-6 w-6 text-accent" />
              <h3 className="mt-5 text-lg font-semibold text-card-foreground">{p.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="about" className="border-y border-border bg-card">
        <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img
              src={portraitImg}
              alt="Адвокат Нурмахан Ильясов"
              loading="lazy"
              width={912}
              height={1104}
              className="w-full rounded-2xl object-cover"
              style={{ boxShadow: "var(--shadow-soft)" }}
            />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.25em] text-accent">Об адвокате</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">Ильясов Нурмахан Асанович</h2>
            <p className="mt-6 leading-relaxed text-muted-foreground">
              Практикующий адвокат в Астане. Работает с делами, где важна скорость реакции и
              внимание к деталям: от уголовной защиты и происшествий до сложных гражданских споров.
              Клиенты отмечают оперативность, ответственность и добросовестность в работе.
            </p>
            <ul className="mt-8 space-y-4">
              {[
                "Личное ведение дела — без передачи помощникам",
                "Честная оценка перспектив до заключения соглашения",
                "Выезд к доверителю и связь в любое время суток",
              ].map((line) => (
                <li key={line} className="flex items-start gap-3 text-sm text-card-foreground">
                  <ArrowRight className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <h2 className="text-3xl font-semibold sm:text-4xl">Как строится работа</h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="border-t border-border pt-6">
              <span className="font-[family-name:var(--font-display)] text-sm text-accent">{s.n}</span>
              <h3 className="mt-3 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reviews" className="border-y border-border bg-card py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-accent">Отзывы</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">4,6 из 5 по оценкам клиентов</h2>
            </div>
            <div className="flex items-center gap-1 text-accent">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {reviews.map((r) => (
              <figure key={r.text} className="rounded-2xl border border-border bg-background p-7">
                <blockquote className="text-sm leading-relaxed">«{r.text}»</blockquote>
                <figcaption className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
                  Ответ адвоката: <span className="text-accent">{r.reply}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative isolate overflow-hidden">
        <img
          src={detailImg}
          alt="Подписание юридических документов рядом с весами правосудия"
          loading="lazy"
          width={1200}
          height={800}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: "var(--gradient-hero)" }}
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-6xl px-6 py-24 text-center">
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold sm:text-4xl">
            Расскажите о ситуации — оценю перспективы честно
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-muted-foreground">
            Первичная консультация по телефону в любое время суток. Чем раньше подключается адвокат,
            тем больше вариантов защиты.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="bg-accent px-8 text-accent-foreground hover:bg-accent/90">
              <a href="tel:+77000000000">
                <Phone className="mr-2 h-4 w-4" /> Позвонить адвокату
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-border bg-transparent px-8 hover:bg-secondary"
            >
              <a href="https://wa.me/77000000000" target="_blank" rel="noopener noreferrer">
                Написать в WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </section>

      <footer className="bg-background py-12">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p className="font-[family-name:var(--font-display)] text-base font-semibold text-foreground">
            Адвокат Нурмахан Ильясов
          </p>
          <p className="flex items-center gap-2">
            <MapPin className="h-4 w-4 text-accent" /> Астана, Казахстан
          </p>
          <p className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-accent" /> Приём обращений круглосуточно
          </p>
        </div>
      </footer>
    </div>
  );
}