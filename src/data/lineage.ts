import khalkhaJetsunDhampaImg from "../assets/portraits/khalkha_jetsun_dampa.webp";

export interface HistoricalEpoch {
  era: string;
  title: string;
  desc: string;
}

export const HISTORICAL_TIMELINE: HistoricalEpoch[] = [
  {
    era: "1294",
    title: "Establishment in Jomonang Valley",
    desc: "Kunpang Thukje Tsöndrü (1243–1313) unifies the seventeen Dro lineage transmissions of the Kālacakra Tantra and establishes the Jonang hermitage in Tsang.",
  },
  {
    era: "1292 – 1361",
    title: "Dölpopa & the Great Kumbum",
    desc: 'Kunkhyen Dölpopa Sherab Gyaltsen builds the Great Stupa of Jomonang (1330–1333) and authors the "Mountain Doctrine" (Ri chos nges don rgya mtsho), formulating the definitive Shentong Madhyamaka view.',
  },
  {
    era: "1575 – 1634/1635",
    title: "Jetsun Tāranātha",
    desc: "The 16th throne-holder, scholar, and historian establishes Takten Damchö Ling Monastery (1615), writes definitive treatises on the Six-fold Vajrayoga (Mthong ba don ldan), and compiles the seminal History of Buddhism in India (1608).",
  },
  {
    era: "17th – 20th Century",
    title: "Ü-Tsang Conversion & Amdo Citadel",
    desc: "Following the 1650–1658 conversion of Takten Damchö Ling into Ganden Phuntsok Ling in Ü-Tsang, the Jonang contemplative lineages, scholastic commentaries, and woodblock archives endured intact in Eastern Tibet (Amdo and Kham), centered at Dzamthang Tsangwa Monastery under Khedrup Lodrö Namgyal and affiliated hermitages in Ngawa and Golok.",
  },
  {
    era: "1962 – Present",
    title: "Exile Re-establishment in Shimla",
    desc: "Lama Jinpa Gyatso establishes Sangye Choeling in Sanjauli, Shimla (1962–1963) and offers it on July 6, 1990 to the 14th Dalai Lama, who names it Main Jonang Takten Phuntsok Choeling, appoints the 9th Khalkha Jetsun Dampa in 1997, and oversees the school's September 2011 CTA ecclesiastical recognition.",
  },
];

export const LINEAGE_HEAD = {
  name: "H.H. 9th Khalkha Jetsun Dampa",
  tibetanName: "འཇམ་དཔལ་རྣམ་གྲོལ་ཆོས་ཀྱི་རྒྱལ་མཚན།",
  tibetanTitle: "ཁལ་ཁ་རྗེ་བཙུན་དམ་པ་སྐུ་ཕྲེང་དགུ་པ།",
  phoneticName: "Jampal Namdrol Chökyi Gyaltsen",
  dates: "1933 – 2012",
  title: "Reincarnation of Jetsun Tāranātha & Jonang Supreme Head (1997–2012)",
  portrait: khalkhaJetsunDhampaImg,
  portraitAlt: "H.H. 9th Khalkha Jetsun Dampa Jampal Namdrol Chökyi Gyaltsen",
  portraitCaption:
    "H.H. 9th Khalkha Jetsun Dampa Jampal Namdrol (1933–2012), recognized reincarnation of Jetsun Tāranātha and Supreme Head of the Jonang tradition.",

  narrativeParagraphs: [
    "Jetsun Dampa Jampal Namdrol linked the Jonang tradition in exile with the revival of Buddhism in Mongolia. The Jebtsundamba Khutuktu incarnation line shares deep historical ties with Jonang through its founder, Jetsun Tāranātha, whose works on the Kālacakra Tantra and Shentong Madhyamaka were transmitted to Mongolia.",
    "As the 9th Jebtsundamba, Jampal Namdrol worked to restore Buddhist monastic education in Mongolia following the communist era. In 1997, the 14th Dalai Lama appointed him formal head of the Jonang tradition in exile, providing crucial institutional stewardship ahead of the school's formal ecclesiastical recognition in September 2011 at the 11th Tibetan Religious Conference.",
    "Through this appointment, he oversaw the consecration of the Main Jonang Takten Phuntsok Choeling monastery in Shimla and supported the transmission of Kālacakra practice cycles across Tibetan and Mongolian monastic communities.",
  ],

  pillars: [
    {
      kicker: "1997 Recognition",
      desc: "Appointed head of the Jonang tradition in exile by the 14th Dalai Lama.",
    },
    {
      kicker: "Mongolian Line",
      desc: "9th Bogd Gegeen, maintaining the lineage bridge founded by Zanabazar.",
    },
    {
      kicker: "Doctrinal Seat",
      desc: "Preserved Shentong Madhyamaka and Kālacakra Six Yogas transmission.",
    },
  ],
} as const;

export interface HistoricalMasterSummary {
  id: string;
  dates: string;
  nameEn: string;
  nameBo: string;
  role: string;
  highlighted?: boolean;
  bio: string;
}

export const HISTORICAL_PROGENITORS: HistoricalMasterSummary[] = [
  {
    id: "yumo",
    dates: "11th – 12th c.",
    nameEn: "Yumo Mikyö Dorjé",
    nameBo: "ཡུ་མོ་མི་བསྐྱོད་རྡོ་རྗེ།",
    role: "Progenitor of Shentong Meditation",
    bio: "Disciple of Somanātha and early Tibetan master of the Dro Kālacakra lineage who articulated the clear-light luminosity of empty ultimate reality.",
  },
  {
    id: "kunpang",
    dates: "1243 – 1313",
    nameEn: "Kunpang Thukje Tsöndrü",
    nameBo: "ཀུན་སྤངས་ཐུགས་རྗེ་བརྩོན་འགྲུས།",
    role: "Founder of Jomonang (1294)",
    bio: "Synthesized seventeen distinct Kālacakra transmission currents in Tibet and established the original Jomonang hermitage in Tsang in 1294.",
  },
  {
    id: "dolpopa",
    dates: "1292 – 1361",
    nameEn: "Kunkhyen Dölpopa Sherab Gyaltsen",
    nameBo: "ཀུན་མཁྱེན་དོལ་པོ་པ་ཤེས་རབ་རྒྱལ་མཚན།",
    role: "Omniscient Formulator of Shentong",
    highlighted: true,
    bio: "Built the Great Kumbum Stupa of Jomonang (1330–1333) and composed Ri chos nges don rgya mtsho ('Mountain Doctrine'), defining Other-Emptiness.",
  },
  {
    id: "taranatha",
    dates: "1575 – 1634/1635",
    nameEn: "Jetsun Tāranātha Kunga Nyingpo",
    nameBo: "རྗེ་བཙུན་ཏཱ་ར་ནཱ་ཐ།",
    role: "16th Throne-Holder · Founder of Takten Damchö Ling",
    highlighted: true,
    bio: "Founded Takten Damchö Ling in 1615, authored Mthong ba don ldan on the Six-fold Vajrayoga and the History of Buddhism in India, and initiated the Mongolian link.",
  },
  {
    id: "lodro-namgyal",
    dates: "1618 – 1683",
    nameEn: "Khedrup Lodrö Namgyal",
    nameBo: "མཁས་གྲུབ་བློ་གྲོས་རྣམ་རྒྱལ།",
    role: "Eastern Tibetan Lineages Protector",
    bio: "Root lineage holder whose Amdo monastic network, centered at Dzamthang Tsangwa, safeguarded the Jonang transmissions intact following the 1650–1658 Ü-Tsang conversion.",
  },
  {
    id: "lama-jinpa",
    dates: "Est. 1962–1963 · Offered 1990",
    nameEn: "Lama Jinpa Gyatso",
    nameBo: "བླ་མ་སྦྱིན་པ་རྒྱ་མཚོ།",
    role: "Founder of Sangye Choeling (Sanjauli, Shimla)",
    bio: "Meditation master from Rebgong (Amdo) who built Sangye Choeling in Sanjauli in 1962–1963 and formally offered it to H.H. the 14th Dalai Lama on July 6, 1990.",
  },
];
