export interface FaqEntry {
  question: string;
  answer: string;
}

/** Canonical FAQs rendered visibly on `/introduction` and emitted as `FAQPage` JSON-LD. */
export const INTRODUCTION_FAQS: FaqEntry[] = [
  {
    question: "What is the Jonang tradition of Tibetan Buddhism?",
    answer:
      "Jonang is one of the distinct historical schools of Tibetan Buddhism, formally recognized as the fifth tradition alongside Nyingma, Kagyu, Sakya, and Gelug. Founded in the 13th century by Kunpang Thukje Tsöndrü, Jonang is renowned as the primary custodian of the Shentong Madhyamaka philosophical view and the completion-stage Six-fold Vajrayoga of the Kālacakra Tantra.",
  },
  {
    question: "What is Shentong (Other-Emptiness)?",
    answer:
      "Shentong (Other-Emptiness) is a Great Madhyamaka view championed by the 14th-century Jonang master Dölpopa Sherab Gyaltsen. It asserts that conventional phenomena are empty of self-nature (rangtong), while ultimate reality—the unconditioned luminous awareness and Buddha-nature (Tathāgatagarbha)—is permanent, replete with enlightened qualities, and empty only of adventitious obscurations (āgantukamala).",
  },
  {
    question: "How does the Jonang Kālacakra transmission differ from other Tibetan schools?",
    answer:
      "While other Tibetan schools preserved primarily the ritual and explanatory branches of the Ra lineage (rwa lugs), Jonang became the supreme guardian of the contemplative Dro lineage ('bro lugs). Jonang monks undergo intensive solitary three-year retreats practicing the completion-stage Six-fold Vajrayoga (Sbyor drug) in total darkness (mun khang).",
  },
  {
    question: "Where is the main Jonang monastery in exile?",
    answer:
      "The primary seat of the Jonang tradition in exile is Main Jonang Takten Phuntsok Choeling, located on the pine-covered ridge of Sanjauli in Shimla, Himachal Pradesh 171006, India.",
  },
];
