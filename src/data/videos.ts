export interface VideoKeyTheme {
  num: string;
  title: string;
  desc: string;
}

export interface FeaturedVideoMeta {
  videoId: string;
  title: string;
  tibetanTitle: string;
  subtitle: string;
  summary: string;
  badge: string;
  channelName: string;
  channelUrl?: string;
  duration: string;
  uploadDate: string;
  thumbnailUrl: string;
  actionHref: string;
  actionLabel: string;
  keyThemes?: VideoKeyTheme[];
}

/** Canonical video metadata shared between `VideoFeature` embeds and Schema.org `VideoObject`. */
export const FEATURED_VIDEOS: Record<"monastery" | "doctrine", FeaturedVideoMeta> = {
  monastery: {
    videoId: "pr00n4no4Vc",
    title: "First Day of Tara Puja at Shimla Jonang Monastery",
    tibetanTitle: "༄༅། །ཇོ་ནང་དགོན་པའི་འཕགས་མ་སྒྲོལ་མའི་ཚོགས་མཆོད། །",
    subtitle:
      "Annual Liturgical Assemblies, Sacred Chanting & Tara Puja at Main Jonang Takten Phuntsok Choeling",
    summary:
      "Archival ceremony recording the commencement of the annual Noble Tārā Puja (Drolma Tsokchod) at Main Jonang Takten Phuntsok Choeling in Sanjauli, Shimla. The assembly of resident Geshes, monastic scholars, and students gather in the main prayer hall to chant the Praises to the Twenty-One Tārās, sound ritual horns and instruments, and dedicate collective merit for the welfare of all beings.",
    badge: "Monastic Liturgy",
    channelName: "Shimla Jonang Buddhist Monastery",
    duration: "Live Assembly Ceremony",
    uploadDate: "2024-01-01",
    thumbnailUrl: "https://i.ytimg.com/vi/pr00n4no4Vc/hqdefault.jpg",
    actionHref: "#weekly-schedule",
    actionLabel: "Monastery Liturgical Schedule",
  },
  doctrine: {
    videoId: "PKFl2_WiUd0",
    title: "Dölpopa Biography Part 1: Realization & Jomonang",
    tibetanTitle: "༄༅། །ཀུན་མཁྱེན་དོལ་པོ་པ་ཤེས་རབ་རྒྱལ་མཚན་གྱི་རྣམ་ཐར། །",
    subtitle: "The Life of Kunkhyen Dölpopa & the Codification of Shentong Madhyamaka",
    summary:
      "A biographical documentary produced by Jonang Dharma Volunteers chronicling the life of Kunkhyen Dölpopa Sherab Gyaltsen (1292–1361). From his early training in Dölpo through scholastic mastery at Sakya to his breakthrough realization at Jomonang, this documentary details his formulation of the definitive Shentong view and the consecration of the Great Kumbum.",
    badge: "Biographical Documentary",
    channelName: "Jonang Dharma Volunteers",
    channelUrl: "https://www.youtube.com/@JonangDharma",
    duration: "Part 1 · Documentary",
    uploadDate: "2024-01-01",
    thumbnailUrl: "https://i.ytimg.com/vi/PKFl2_WiUd0/hqdefault.jpg",
    actionHref: "#shentong-bibliography",
    actionLabel: "Dölpopa Treatises in Bibliography",
    keyThemes: [
      {
        num: "01",
        title: "Himalayan Origins & Sakya Scholasticism",
        desc: "Early training in western Tibet and comprehensive mastery of Buddhist epistemological texts and Prajñāpāramitā.",
      },
      {
        num: "02",
        title: "The Shentong Realization",
        desc: "Unfolding the definitive Third Turning view of Tathāgatagarbha and Kālacakra Six-fold Vajrayoga at Jomonang.",
      },
      {
        num: "03",
        title: "The Great Kumbum of Jomonang",
        desc: "Architectural and spiritual consecration of the monumental multi-tiered stupa (1330–1333), embodying the cosmic mandala.",
      },
    ],
  },
};
