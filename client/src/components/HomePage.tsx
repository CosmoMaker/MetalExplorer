import { useState } from 'react';
import Header from './Header';
import Footer from './Footer';
import SubGenreCard from './SubGenreCard';
import SubGenreDetail from './SubGenreDetail';

// Mock data for metal sub-genres - todo: remove mock functionality
const metalGenres = [
  {
    name: 'Heavy',
    description: 'Heavy metal is a genre of rock music that developed in the late 1960s and early 1970s. It is characterized by a thick, massive sound, distorted guitars, and aggressive vocals.',
    characteristics: ['Powerful, distorted guitar riffs', 'Strong, driving rhythm section', 'Aggressive or operatic vocals', 'Emphasis on guitar solos'],
    notableBands: ['Black Sabbath', 'Iron Maiden', 'Judas Priest', 'Deep Purple']
  },
  {
    name: 'Glam',
    description: 'Glam metal combines the power and attitude of heavy metal with the visual theatricality and hooks of glam rock. Popular in the 1980s, it features catchy melodies and flamboyant aesthetics.',
    characteristics: ['Catchy, anthemic choruses', 'Flashy, theatrical appearance', 'Guitar-driven with melodic solos', 'Commercial appeal'],
    notableBands: ['Mötley Crüe', 'Poison', 'Def Leppard', 'Twisted Sister']
  },
  {
    name: 'Thrash',
    description: 'Thrash metal emerged in the early 1980s, characterized by its fast tempo and aggression. It combines the speed of hardcore punk with the complexity of traditional heavy metal.',
    characteristics: ['Fast, aggressive tempo', 'Palm-muted guitar riffs', 'Complex song structures', 'Aggressive vocals'],
    notableBands: ['Metallica', 'Slayer', 'Megadeth', 'Anthrax']
  },
  {
    name: 'Groove',
    description: 'Groove metal emphasizes heavy guitar riffs and rhythmic precision. It developed in the early 1990s as a fusion of thrash metal and traditional heavy metal with a focus on rhythm.',
    characteristics: ['Heavy, rhythmic guitar riffs', 'Mid-tempo grooves', 'Powerful drumming', 'Less emphasis on speed'],
    notableBands: ['Pantera', 'Lamb of God', 'Machine Head', 'Sepultura']
  },
  {
    name: 'Doom',
    description: 'Doom metal is characterized by slow tempos, low-tuned guitars, and a heavy, atmospheric sound. It often evokes a sense of despair, dread, and impending doom.',
    characteristics: ['Slow, heavy tempos', 'Low-tuned, distorted guitars', 'Atmospheric and melancholic', 'Emphasis on mood over speed'],
    notableBands: ['Black Sabbath', 'Candlemass', 'Electric Wizard', 'Sleep']
  },
  {
    name: 'Death',
    description: 'Death metal is an extreme subgenre characterized by heavily distorted guitars, aggressive drumming, deep growling vocals, and complex song structures.',
    characteristics: ['Heavily distorted guitars', 'Blast beat drumming', 'Growled vocals', 'Technical musicianship'],
    notableBands: ['Death', 'Morbid Angel', 'Cannibal Corpse', 'Obituary']
  },
  {
    name: 'Black',
    description: 'Black metal is known for its fast tempos, shrieked vocals, heavily distorted guitars, and lo-fi recording. It often incorporates themes of darkness, evil, and anti-religion.',
    characteristics: ['Tremolo-picked guitar riffs', 'Shrieked vocals', 'Fast, repetitive drumming', 'Dark, atmospheric themes'],
    notableBands: ['Mayhem', 'Burzum', 'Darkthrone', 'Emperor']
  },
  {
    name: 'Folk',
    description: 'Folk metal combines heavy metal with traditional folk music elements, often incorporating folk instruments and melodies from various cultural traditions.',
    characteristics: ['Folk instruments integration', 'Cultural/mythological themes', 'Melodic elements', 'Varied vocal styles'],
    notableBands: ['Eluveitie', 'Korpiklaani', 'Finntroll', 'Ensiferum']
  },
  {
    name: 'Power',
    description: 'Power metal is characterized by uplifting keyboard sounds, fast tempo, and high-pitched vocals. It often features fantasy themes and emphasizes melody and harmony.',
    characteristics: ['Fast, uplifting tempos', 'High-pitched vocals', 'Keyboard melodies', 'Fantasy/epic themes'],
    notableBands: ['Helloween', 'Blind Guardian', 'DragonForce', 'Stratovarius']
  },
  {
    name: 'Gothic',
    description: 'Gothic metal combines heavy metal with gothic rock elements, featuring dark, romantic themes and often incorporating keyboards, orchestral elements, or operatic vocals.',
    characteristics: ['Dark, romantic atmosphere', 'Keyboard/orchestral elements', 'Contrasting vocal styles', 'Theatrical presentation'],
    notableBands: ['Paradise Lost', 'Type O Negative', 'Lacuna Coil', 'Within Temptation']
  },
  {
    name: 'Progressive',
    description: 'Progressive metal emphasizes complex compositions, unusual time signatures, and technical musicianship. It often features lengthy songs with conceptual themes.',
    characteristics: ['Complex song structures', 'Unusual time signatures', 'Technical proficiency', 'Conceptual themes'],
    notableBands: ['Dream Theater', 'Tool', 'Opeth', 'Mastodon']
  },
  {
    name: 'Avant-Garde',
    description: 'Avant-garde metal pushes the boundaries of traditional metal by incorporating experimental elements, unconventional instruments, and innovative song structures.',
    characteristics: ['Experimental approach', 'Unconventional instruments', 'Innovative structures', 'Artistic expression'],
    notableBands: ['Mr. Bungle', 'Arcturus', 'Diablo Swing Orchestra', 'Sigh']
  },
  {
    name: 'Post-Metal',
    description: 'Post-metal combines heavy metal with post-rock elements, featuring long instrumental passages, dynamic shifts, and atmospheric soundscapes.',
    characteristics: ['Long instrumental sections', 'Dynamic volume shifts', 'Atmospheric soundscapes', 'Post-rock influences'],
    notableBands: ['Neurosis', 'Isis', 'Pelican', 'Russian Circles']
  },
  {
    name: 'Industrial',
    description: 'Industrial metal fuses heavy metal with industrial music, incorporating electronic elements, samples, and mechanical rhythms for a cold, machine-like sound.',
    characteristics: ['Electronic elements', 'Mechanical rhythms', 'Samples and loops', 'Cold, aggressive sound'],
    notableBands: ['Ministry', 'Fear Factory', 'Rammstein', 'Nine Inch Nails']
  },
  {
    name: 'Nu Metal',
    description: 'Nu metal emerged in the 1990s, combining heavy metal with elements of alternative rock, hip hop, and electronic music, often featuring down-tuned guitars and rap vocals.',
    characteristics: ['Down-tuned guitars', 'Rap/singing combinations', 'Electronic elements', 'Alternative influences'],
    notableBands: ['Korn', 'Limp Bizkit', 'Linkin Park', 'System of a Down']
  },
  {
    name: 'Metalcore',
    description: 'Metalcore combines extreme metal and hardcore punk, featuring breakdowns, screamed vocals, and melodic elements. It gained popularity in the 2000s.',
    characteristics: ['Breakdown sections', 'Screamed/clean vocals', 'Melodic guitar lines', 'Hardcore punk influence'],
    notableBands: ['Killswitch Engage', 'As I Lay Dying', 'Bullet for My Valentine', 'Trivium']
  },
  {
    name: 'Grindcore',
    description: 'Grindcore is an extreme fusion of death metal and hardcore punk, characterized by very short songs, blast beats, and heavily distorted guitars.',
    characteristics: ['Very short songs', 'Blast beat drumming', 'Heavily distorted sound', 'Extreme tempo'],
    notableBands: ['Napalm Death', 'Pig Destroyer', 'Carcass', 'Brutal Truth']
  }
];

export default function HomePage() {
  const [selectedGenre, setSelectedGenre] = useState<typeof metalGenres[0] | null>(null);

  if (selectedGenre) {
    return (
      <SubGenreDetail
        name={selectedGenre.name}
        description={selectedGenre.description}
        characteristics={selectedGenre.characteristics}
        notableBands={selectedGenre.notableBands}
        onBack={() => setSelectedGenre(null)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      
      <main className="flex-1 p-4 overflow-y-auto">
        <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
          {metalGenres.map((genre) => (
            <SubGenreCard
              key={genre.name}
              name={genre.name}
              onClick={() => setSelectedGenre(genre)}
            />
          ))}
        </div>
      </main>
      
      <Footer />
    </div>
  );
}