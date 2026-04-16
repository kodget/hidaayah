"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  BookOpen,
  ChevronDown,
  ChevronUp,
  Bookmark,
  Share2,
  Settings2,
  Type,
  Minus,
  Plus
} from "lucide-react"
import { motion, AnimatePresence } from "framer-motion"

const surahData: Record<number, {
  name: string
  arabicName: string
  meaning: string
  type: string
  verses: Array<{
    number: number
    arabic: string
    translation: string
    transliteration: string
    tafsir: string
  }>
}> = {
  1: {
    name: "Al-Fatihah",
    arabicName: "الفاتحة",
    meaning: "The Opening",
    type: "Meccan",
    verses: [
      {
        number: 1,
        arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
        transliteration: "Bismillahir Rahmanir Raheem",
        tafsir: "This verse, known as the Basmalah, is the key that opens the door to the Quran. It reminds us to begin every action with Allah's name, seeking His blessings and guidance."
      },
      {
        number: 2,
        arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
        translation: "All praise is due to Allah, Lord of all the worlds.",
        transliteration: "Alhamdulillahi Rabbil 'Aalameen",
        tafsir: "This verse establishes the fundamental truth that all gratitude belongs to Allah alone. He is the Rabb - the Creator, Sustainer, and Master of everything that exists."
      },
      {
        number: 3,
        arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
        translation: "The Most Gracious, the Most Merciful.",
        transliteration: "Ar-Rahmanir Raheem",
        tafsir: "These two names of Allah emphasize His infinite mercy. Ar-Rahman refers to His mercy that encompasses all creation, while Ar-Raheem refers to His special mercy for the believers."
      },
      {
        number: 4,
        arabic: "مَالِكِ يَوْمِ الدِّينِ",
        translation: "Master of the Day of Judgment.",
        transliteration: "Maaliki Yawmid Deen",
        tafsir: "This verse reminds us of the Day of Accountability when Allah will judge all creation. On that day, no one will have any authority except Him."
      },
      {
        number: 5,
        arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
        translation: "You alone we worship, and You alone we ask for help.",
        transliteration: "Iyyaka na'budu wa iyyaka nasta'een",
        tafsir: "The heart of the surah - declaring exclusive worship and seeking help from Allah alone. This is the essence of tawheed (monotheism)."
      },
      {
        number: 6,
        arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
        translation: "Guide us to the straight path.",
        transliteration: "Ihdinas Siratal Mustaqeem",
        tafsir: "After establishing our relationship with Allah, we make the most important dua - asking for guidance to the path that leads to His pleasure and Paradise."
      },
      {
        number: 7,
        arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
        translation: "The path of those upon whom You have bestowed favor, not of those who have earned [Your] anger or of those who are astray.",
        transliteration: "Siratal lazeena an'amta 'alayhim ghayril maghdubi 'alayhim wa lad daalleen",
        tafsir: "This final verse clarifies what the straight path means: following those blessed by Allah (prophets, truthful ones, martyrs, righteous) and avoiding the paths of those who went astray."
      }
    ]
  },
  55: {
    name: "Ar-Rahman",
    arabicName: "الرحمن",
    meaning: "The Most Merciful",
    type: "Medinan",
    verses: [
      {
        number: 1,
        arabic: "الرَّحْمَٰنُ",
        translation: "The Most Merciful",
        transliteration: "Ar-Rahman",
        tafsir: "Allah begins this surah with one of His most beautiful names, emphasizing His infinite mercy that encompasses all creation."
      },
      {
        number: 2,
        arabic: "عَلَّمَ الْقُرْآنَ",
        translation: "Taught the Quran",
        transliteration: "'Allamal Quran",
        tafsir: "The first blessing mentioned is the teaching of the Quran - the greatest gift to humanity, containing guidance for all aspects of life."
      },
      {
        number: 3,
        arabic: "خَلَقَ الْإِنسَانَ",
        translation: "Created mankind",
        transliteration: "Khalaqal Insaan",
        tafsir: "Human creation is highlighted as one of Allah's greatest signs. We are created in the best form with unique faculties."
      },
      {
        number: 4,
        arabic: "عَلَّمَهُ الْبَيَانَ",
        translation: "Taught him eloquent speech",
        transliteration: "'Allamahul Bayaan",
        tafsir: "The ability to express ourselves through speech is a tremendous blessing that distinguishes humans from other creatures."
      },
      {
        number: 13,
        arabic: "فَبِأَيِّ آلَاءِ رَبِّكُمَا تُكَذِّبَانِ",
        translation: "So which of the favors of your Lord would you deny?",
        transliteration: "Fabi ayyi aalaa'i Rabbikumaa tukazzibaan",
        tafsir: "This refrain is repeated 31 times in this surah, asking both humans and jinn to reflect on Allah's countless blessings."
      }
    ]
  }
}

const defaultSurah = {
  name: "Surah",
  arabicName: "",
  meaning: "",
  type: "Meccan",
  verses: [
    {
      number: 1,
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      translation: "In the name of Allah, the Most Gracious, the Most Merciful.",
      transliteration: "Bismillahir Rahmanir Raheem",
      tafsir: "This verse begins the surah with Allah's name, seeking His blessings."
    }
  ]
}

interface QuranReaderProps {
  surahNumber: number
}

export function QuranReader({ surahNumber }: QuranReaderProps) {
  const surah = surahData[surahNumber] || { ...defaultSurah, name: `Surah ${surahNumber}` }

  const [isPlaying, setIsPlaying] = useState(false)
  const [currentVerse, setCurrentVerse] = useState(1)
  const [showSettings, setShowSettings] = useState(false)
  const [showTafsir, setShowTafsir] = useState<number | null>(null)
  const [arabicSize, setArabicSize] = useState(3)
  const [showTransliteration, setShowTransliteration] = useState(true)
  const [isMuted, setIsMuted] = useState(false)
  const [bookmarkedVerses, setBookmarkedVerses] = useState<number[]>([])

  const toggleBookmark = (verseNumber: number) => {
    setBookmarkedVerses(prev =>
      prev.includes(verseNumber)
        ? prev.filter(v => v !== verseNumber)
        : [...prev, verseNumber]
    )
  }

  const arabicSizeClass = [
    "text-xl md:text-2xl",
    "text-2xl md:text-3xl",
    "text-3xl md:text-4xl",
    "text-4xl md:text-5xl",
    "text-5xl md:text-6xl"
  ][arabicSize - 1]

  return (
    <div className="space-y-4">
      {/* Surah Header */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="p-5 rounded-2xl bg-gradient-to-br from-card to-teal-muted border border-teal/15 shadow-sm"
      >
        <div className="flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-xl bg-primary/10 text-primary text-xs font-bold">
                Surah {surahNumber}
              </span>
              <span className={cn(
                "px-2 py-1 rounded-lg text-xs font-bold",
                surah.type === "Meccan" ? "bg-teal-muted text-teal" : "bg-gold-muted text-accent"
              )}>
                {surah.type}
              </span>
            </div>
            <h1 className="text-xl md:text-2xl font-serif font-bold text-foreground">
              {surah.name}
            </h1>
            <p className="text-sm text-muted-foreground">{surah.meaning}</p>
          </div>
          <div className="text-right">
            <p
              className="text-3xl md:text-4xl text-foreground"
              style={{ fontFamily: "var(--font-arabic)" }}
            >
              {surah.arabicName}
            </p>
            <p className="text-xs text-muted-foreground mt-1">
              {surah.verses.length} verses
            </p>
          </div>
        </div>
      </motion.div>

      {/* Audio Player */}
      <div className="p-4 rounded-2xl bg-card border border-border shadow-sm">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setCurrentVerse(Math.max(1, currentVerse - 1))}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <SkipBack className="w-4 h-4" />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(
                "p-3 rounded-xl transition-all duration-200",
                isPlaying
                  ? "bg-gradient-to-br from-primary to-teal text-white shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setCurrentVerse(Math.min(surah.verses.length, currentVerse + 1))}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <SkipForward className="w-4 h-4" />
            </motion.button>
          </div>

          <div className="flex-1 text-center">
            <p className="text-sm font-semibold text-foreground">
              Verse {currentVerse} of {surah.verses.length}
            </p>
            <p className="text-xs text-muted-foreground">
              {isPlaying ? "Playing..." : "Paused"}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setIsMuted(!isMuted)}
              className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setShowSettings(!showSettings)}
              className={cn(
                "p-2 rounded-xl transition-colors",
                showSettings
                  ? "bg-primary/10 text-primary"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <Settings2 className="w-4 h-4" />
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {showSettings && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="overflow-hidden"
            >
              <div className="mt-4 pt-4 border-t border-border space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Type className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm text-foreground font-medium">Arabic Size</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <motion.button
                      whileTap={{ scale: 0.88 }}
                      onClick={() => setArabicSize(Math.max(1, arabicSize - 1))}
                      className="p-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      <Minus className="w-3 h-3" />
                    </motion.button>
                    <span className="text-sm font-bold w-8 text-center">{arabicSize}</span>
                    <motion.button
                      whileTap={{ scale: 0.88 }}
                      onClick={() => setArabicSize(Math.min(5, arabicSize + 1))}
                      className="p-1.5 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                    >
                      <Plus className="w-3 h-3" />
                    </motion.button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground font-medium">Show Transliteration</span>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setShowTransliteration(!showTransliteration)}
                    className={cn(
                      "w-11 h-6 rounded-full transition-colors duration-200 relative",
                      showTransliteration ? "bg-primary" : "bg-secondary"
                    )}
                  >
                    <motion.span
                      animate={{ x: showTransliteration ? 20 : 2 }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow block"
                    />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Verses */}
      <div className="space-y-4">
        {surah.verses.map((verse, index) => (
          <motion.div
            key={verse.number}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.06 }}
            className={cn(
              "p-5 md:p-6 rounded-2xl bg-card border transition-all duration-200",
              currentVerse === verse.number
                ? "border-primary/40 ring-2 ring-primary/15 shadow-sm"
                : "border-border hover:border-primary/20"
            )}
          >
            {/* Verse Header */}
            <div className="flex items-center justify-between mb-4">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-primary/10 to-teal/10 text-primary flex items-center justify-center font-bold text-sm">
                {verse.number}
              </div>
              <div className="flex items-center gap-1">
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={() => toggleBookmark(verse.number)}
                  className={cn(
                    "p-2 rounded-xl transition-colors",
                    bookmarkedVerses.includes(verse.number)
                      ? "text-accent bg-gold-muted"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Bookmark className={cn("w-4 h-4", bookmarkedVerses.includes(verse.number) && "fill-current")} />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  onClick={() => setCurrentVerse(verse.number)}
                  className={cn(
                    "p-2 rounded-xl transition-colors",
                    currentVerse === verse.number
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Play className="w-4 h-4" />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.88 }}
                  className="p-2 rounded-xl text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                </motion.button>
              </div>
            </div>

            {/* Arabic Text */}
            <p
              className={cn(
                "text-foreground text-center leading-[2.5] mb-4",
                arabicSizeClass
              )}
              style={{ fontFamily: "var(--font-arabic)" }}
            >
              {verse.arabic}
            </p>

            {showTransliteration && (
              <p className="text-sm text-muted-foreground text-center mb-3 italic">
                {verse.transliteration}
              </p>
            )}

            <p className="text-foreground/90 text-center font-serif leading-relaxed">
              {verse.translation}
            </p>

            <button
              onClick={() => setShowTafsir(showTafsir === verse.number ? null : verse.number)}
              className="flex items-center gap-2 mx-auto mt-4 text-sm text-primary hover:text-primary/80 transition-colors font-semibold"
            >
              <BookOpen className="w-4 h-4" />
              <span>{showTafsir === verse.number ? "Hide" : "Show"} Tafsir</span>
              {showTafsir === verse.number ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            <AnimatePresence>
              {showTafsir === verse.number && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="overflow-hidden"
                >
                  <div className="mt-4 p-4 rounded-xl bg-gradient-to-br from-secondary/50 to-teal-muted/50">
                    <p className="text-sm text-foreground/80 leading-relaxed">
                      {verse.tafsir}
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
