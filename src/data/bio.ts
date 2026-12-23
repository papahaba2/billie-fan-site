import type { LocalizedText } from "@/types";

/** Данные биографии — факты с Wikipedia (проверены 2026) */

export interface TimelineEvent {
  year: string;
  title: LocalizedText;
  description: LocalizedText;
}

export interface BioSection {
  id: string;
  label: LocalizedText;
  title: LocalizedText;
  paragraphs: LocalizedText[];
}

export const TIMELINE: TimelineEvent[] = [
  {
    year: "2001",
    title: { ru: "Рождение", en: "Born" },
    description: {
      ru: "Билли Эйлиш Пайрат Бэйрд О’Коннелл родилась 18 декабря в Лос-Анджелесе, в семье музыкантов Мэгги Бэйрд и Патрика О’Коннелла.",
      en: "Billie Eilish Pirate Baird O'Connell was born on December 18 in Los Angeles, into a family of musicians Maggie Baird and Patrick O'Connell.",
    },
  },
  {
    year: "2015",
    title: { ru: "«Ocean Eyes» на SoundCloud", en: "\"Ocean Eyes\" on SoundCloud" },
    description: {
      ru: "Брат Финеас написал и спродюсировал «Ocean Eyes» — песня набрала сотни тысяч прослушиваний за две недели и стала началом карьеры.",
      en: "Brother Finneas wrote and produced \"Ocean Eyes\" — the track gathered hundreds of thousands of plays in two weeks and launched her career.",
    },
  },
  {
    year: "2016",
    title: { ru: "Контракт с Darkroom / Interscope", en: "Darkroom / Interscope deal" },
    description: {
      ru: "Джастин Лублайнер подписал Билли на лейблы Darkroom и Interscope — с фокусом на уникальную эстетику, а не на один хит.",
      en: "Justin Lubliner signed Billie to Darkroom and Interscope — focusing on a distinct persona rather than a single hit.",
    },
  },
  {
    year: "2017",
    title: { ru: "EP Don't Smile at Me", en: "EP Don't Smile at Me" },
    description: {
      ru: "Дебютный EP с «copycat» и «watch» поднялся до 14-го места Billboard 200 — «спящий хит», как его назвала пресса.",
      en: "The debut EP with \"copycat\" and \"watch\" reached No. 14 on the Billboard 200 — a \"sleeper hit\" as the press called it.",
    },
  },
  {
    year: "2019",
    title: {
      ru: "When We All Fall Asleep, Where Do We Go?",
      en: "When We All Fall Asleep, Where Do We Go?",
    },
    description: {
      ru: "Дебютный альбом возглавил Billboard 200, а «bad guy» стал №1 в США и получил Diamond-сертификацию RIAA.",
      en: "The debut album topped the Billboard 200, and \"bad guy\" hit No. 1 in the US with RIAA Diamond certification.",
    },
  },
  {
    year: "2020",
    title: { ru: "5 Grammy за одну ночь", en: "5 Grammys in one night" },
    description: {
      ru: "На 62-й церемонии Билли выиграла все четыре главные номинации сразу — лучший новый артист, запись, песня и альбом года.",
      en: "At the 62nd ceremony Billie swept all four general field categories — Best New Artist, Record, Song and Album of the Year.",
    },
  },
  {
    year: "2021",
    title: { ru: "Happier Than Ever", en: "Happier Than Ever" },
    description: {
      ru: "Второй альбом и документальный фильм «The World's a Little Blurry» на Apple TV+ закрепили статус иконки поколения.",
      en: "The second album and the documentary \"The World's a Little Blurry\" on Apple TV+ cemented her generation-icon status.",
    },
  },
  {
    year: "2022",
    title: { ru: "Первый «Оскар» и хедлайнер Coachella", en: "First Oscar and Coachella headliner" },
    description: {
      ru: "Премия «Оскар» за «No Time to Die» и звание самого молодого хедлайнера Coachella и Glastonbury в 20 лет.",
      en: "Academy Award for \"No Time to Die\" and the youngest Coachella and Glastonbury headliner at age 20.",
    },
  },
  {
    year: "2024",
    title: { ru: "Hit Me Hard and Soft", en: "Hit Me Hard and Soft" },
    description: {
      ru: "Третий альбом и второй «Оскар» за «What Was I Made For?» из «Барби»; «birds of a feather» — самая стриминговая песня года.",
      en: "Third album and second Oscar for \"What Was I Made For?\" from Barbie; \"birds of a feather\" — most-streamed song of the year.",
    },
  },
  {
    year: "2026",
    title: { ru: "Концертный фильм Live in 3D", en: "Live in 3D concert film" },
    description: {
      ru: "Хит Me Hard and Soft: The Tour (Live in 3D) — совместно с Джеймсом Кэмероном, в кинотеатрах с 8 мая 2026.",
      en: "Hit Me Hard and Soft: The Tour (Live in 3D) — co-directed with James Cameron, in theaters since May 8, 2026.",
    },
  },
];

export const BIO_SECTIONS: BioSection[] = [
  {
    id: "early-life",
    label: { ru: "01 / Ранняя жизнь", en: "01 / Early life" },
    title: { ru: "Ранняя жизнь", en: "Early life" },
    paragraphs: [
      {
        ru: "Билли выросла в районе Хайленд-Парк в Лос-Анджелесе. Родители — актриса и музыкант Мэгги Бэйрд и актёр Патрик О’Коннелл — обучали детей дома и поощряли творчество: музыку, танцы, актёрское мастерство.",
        en: "Billie grew up in the Highland Park neighborhood of Los Angeles. Her parents — actress and musician Maggie Baird and actor Patrick O'Connell — homeschooled the kids and encouraged creativity: music, dance and acting.",
      },
      {
        ru: "Она начала играть на укулеле в шесть лет, пела в детском хоре Лос-Анджелеса с восьми, а в 11 написала первую «настоящую» песню. Танцами занималась до 2016 года — травма завершила карьеру танцовщицы и увела в студию.",
        en: "She started playing ukulele at six, sang in the Los Angeles Children's Chorus from eight, and wrote her first \"real\" song at 11. She danced until 2016, when an injury ended her dance career and pushed her toward the studio.",
      },
    ],
  },
  {
    id: "career",
    label: { ru: "02 / Карьера", en: "02 / Career" },
    title: { ru: "Карьера", en: "Career" },
    paragraphs: [
      {
        ru: "Всё началось с «Ocean Eyes», написанной братом Финеасом для его группы, но отданной Билли. Песня взорвалась на SoundCloud, и в 2016-м siblings подписаны на Darkroom / Interscope.",
        en: "It started with \"Ocean Eyes\", written by brother Finneas for his band but given to Billie. The track exploded on SoundCloud, and in 2016 the siblings signed to Darkroom / Interscope.",
      },
      {
        ru: "Три студийных альбома, два «Оскара», десять Grammy и мировые туры — при этом Билли и Финеас продолжают писать и продюсировать всё вместе, сохраняя bedroom-pop дух на крупнейших стадионах планеты.",
        en: "Three studio albums, two Academy Awards, ten Grammys and world tours — yet Billie and Finneas still write and produce everything together, keeping the bedroom-pop spirit in the world's biggest arenas.",
      },
    ],
  },
  {
    id: "awards",
    label: { ru: "03 / Награды", en: "03 / Awards" },
    title: { ru: "Достижения", en: "Achievements" },
    paragraphs: [
      {
        ru: "10 Grammy, 2 «Оскара», 9 American Music Awards, 8 MTV VMA, 4 Brit Awards, 2 «Золотых глобуса» и 20 рекордов Гиннесса — по данным Wikipedia на 2026 год.",
        en: "10 Grammys, 2 Academy Awards, 9 American Music Awards, 8 MTV VMAs, 4 Brit Awards, 2 Golden Globes and 20 Guinness World Records — per Wikipedia as of 2026.",
      },
      {
        ru: "В июне 2024 года она стала третьим артистом в истории, преодолевшим 100 млн месячных слушателей на Spotify, а в 2025-м вошла в топ-15 женщин XXI века по версии Billboard.",
        en: "In June 2024 she became the third artist ever to surpass 100 million monthly Spotify listeners, and in 2025 entered Billboard's top 15 women artists of the 21st century.",
      },
    ],
  },
];
