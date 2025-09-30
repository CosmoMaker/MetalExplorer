export interface Genre {
  name: string;
  slug: string;
  description: string;
  characteristics: string[];
  notableBands: string[];
  subcategories?: {
    name: string;
    description?: string;
  }[];
}

export const genres: Genre[] = [
  {
    name: "Heavy",
    slug: "heavy",
    description: "Heavy Metal is the foundation of all metal music, characterized by thick, massive sound, highly amplified distortion, extended guitar solos, emphatic beats, and overall loudness.",
    characteristics: [
      "Distorted guitars with power chords",
      "Prominent bass lines",
      "Emphatic rhythms and beats",
      "Powerful vocals"
    ],
    notableBands: ["Black Sabbath", "Iron Maiden", "Judas Priest", "Motorhead"],
    subcategories: [
      { name: "Heavy Metal (Classic)" },
      { name: "New Wave British Heavy Metal" },
      { name: "Speed Metal" }
    ]
  },
  {
    name: "Glam",
    slug: "glam",
    description: "Glam Metal combines heavy metal with pop sensibilities and theatrical performances, featuring catchy hooks and visual aesthetics.",
    characteristics: [
      "Catchy melodies and hooks",
      "Theatrical performances",
      "Flashy visual aesthetics",
      "Power ballads"
    ],
    notableBands: ["Mötley Crüe", "Poison", "Def Leppard", "Twisted Sister"]
  },
  {
    name: "Thrash",
    slug: "thrash",
    description: "Thrash Metal is characterized by its fast tempo and aggression, featuring low-register guitar riffs and double bass drumming.",
    characteristics: [
      "Extremely fast tempo",
      "Aggressive guitar riffs",
      "Double bass drumming",
      "Shouted vocals"
    ],
    notableBands: ["Metallica", "Slayer", "Megadeth", "Anthrax"]
  },
  {
    name: "Groove",
    slug: "groove",
    description: "Groove Metal emphasizes heavy guitar riffs with a focus on groove and rhythm, blending thrash metal with slower tempos.",
    characteristics: [
      "Syncopated rhythms",
      "Heavy, downtuned riffs",
      "Mid-tempo pace",
      "Groove-oriented structure"
    ],
    notableBands: ["Pantera", "Lamb of God", "Sepultura", "Machine Head"]
  },
  {
    name: "Doom",
    slug: "doom",
    description: "Doom Metal is characterized by slower tempos, low-tuned guitars, and a heavy, thick sound with an emphasis on atmosphere.",
    characteristics: [
      "Slow tempos",
      "Heavy, thick guitar tone",
      "Dark atmosphere",
      "Despair and dread themes"
    ],
    notableBands: ["Black Sabbath", "Candlemass", "Electric Wizard", "Sleep"]
  },
  {
    name: "Death",
    slug: "death",
    description: "Death Metal features heavily distorted guitars, tremolo picking, deep growling vocals, and blast beat drumming.",
    characteristics: [
      "Blast beat drumming",
      "Tremolo picking",
      "Growled vocals",
      "Dark lyrical themes"
    ],
    notableBands: ["Death", "Cannibal Corpse", "Morbid Angel", "Obituary"]
  },
  {
    name: "Black",
    slug: "black",
    description: "Black Metal is known for its fast tempos, shrieking vocals, heavily distorted guitars, and atmospheric elements.",
    characteristics: [
      "Shrieking vocals",
      "Fast tremolo picking",
      "Atmospheric keyboards",
      "Raw production"
    ],
    notableBands: ["Mayhem", "Burzum", "Darkthrone", "Emperor"]
  },
  {
    name: "Folk",
    slug: "folk",
    description: "Folk Metal incorporates traditional folk music elements and instruments with heavy metal, creating a unique cultural blend.",
    characteristics: [
      "Traditional folk instruments",
      "Cultural melodies",
      "Epic storytelling",
      "Blend of acoustic and electric"
    ],
    notableBands: ["Finntroll", "Eluveitie", "Korpiklaani", "Ensiferum"]
  },
  {
    name: "Power",
    slug: "power",
    description: "Power Metal combines traditional metal with speed metal, featuring uplifting themes, clean vocals, and anthemic choruses.",
    characteristics: [
      "Fast tempo",
      "Clean, powerful vocals",
      "Anthemic choruses",
      "Fantasy themes"
    ],
    notableBands: ["Helloween", "Blind Guardian", "DragonForce", "Stratovarius"]
  },
  {
    name: "Gothic",
    slug: "gothic",
    description: "Gothic Metal blends heavy metal with gothic rock, featuring dark atmospheres, keyboards, and often female vocals.",
    characteristics: [
      "Dark, atmospheric sound",
      "Keyboard presence",
      "Beauty and beast vocals",
      "Romantic themes"
    ],
    notableBands: ["Paradise Lost", "Type O Negative", "Moonspell", "Theatre of Tragedy"]
  },
  {
    name: "Progressive",
    slug: "progressive",
    description: "Progressive Metal emphasizes complex compositions, time signature changes, and technical proficiency.",
    characteristics: [
      "Complex song structures",
      "Odd time signatures",
      "Technical instrumental skill",
      "Conceptual themes"
    ],
    notableBands: ["Dream Theater", "Opeth", "Tool", "Mastodon"]
  },
  {
    name: "Avant-Garde",
    slug: "avant-garde",
    description: "Avant-Garde Metal pushes boundaries with experimental approaches, unconventional structures, and diverse influences.",
    characteristics: [
      "Experimental approach",
      "Unconventional structures",
      "Diverse influences",
      "Genre-defying sound"
    ],
    notableBands: ["Arcturus", "Sigh", "Virus", "Solefald"]
  },
  {
    name: "Post-Metal",
    slug: "post-metal",
    description: "Post-Metal explores atmosphere and texture, often featuring long compositions with dynamic shifts between quiet and heavy.",
    characteristics: [
      "Atmospheric soundscapes",
      "Long compositions",
      "Dynamic range",
      "Minimal vocals"
    ],
    notableBands: ["Neurosis", "Isis", "Cult of Luna", "Pelican"]
  },
  {
    name: "Industrial",
    slug: "industrial",
    description: "Industrial Metal combines heavy metal with industrial music, featuring mechanical sounds, synthesizers, and harsh vocals.",
    characteristics: [
      "Electronic elements",
      "Mechanical rhythms",
      "Synthesizer use",
      "Harsh, distorted vocals"
    ],
    notableBands: ["Ministry", "Fear Factory", "Godflesh", "Rammstein"]
  },
  {
    name: "Nu Metal",
    slug: "nu-metal",
    description: "Nu Metal blends heavy metal with alternative rock, hip hop, and other genres, featuring down-tuned guitars and diverse vocal styles.",
    characteristics: [
      "Down-tuned guitars",
      "Hip hop influences",
      "DJ scratching",
      "Diverse vocal styles"
    ],
    notableBands: ["Korn", "Limp Bizkit", "Linkin Park", "Slipknot"]
  },
  {
    name: "Metalcore",
    slug: "metalcore",
    description: "Metalcore fuses extreme metal with hardcore punk, featuring breakdowns, screamed vocals, and melodic elements.",
    characteristics: [
      "Breakdown sections",
      "Screamed and clean vocals",
      "Melodic guitar work",
      "Fast-paced drumming"
    ],
    notableBands: ["Killswitch Engage", "As I Lay Dying", "Parkway Drive", "August Burns Red"]
  },
  {
    name: "Grindcore",
    slug: "grindcore",
    description: "Grindcore is an extreme fusion of death metal and hardcore punk, known for its brevity, speed, and intensity.",
    characteristics: [
      "Extremely fast tempo",
      "Very short songs",
      "Blast beats",
      "Aggressive vocals"
    ],
    notableBands: ["Napalm Death", "Carcass", "Pig Destroyer", "Terrorizer"]
  }
];
