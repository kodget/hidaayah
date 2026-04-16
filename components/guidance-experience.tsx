"use client"

import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"
import {
  Play,
  Pause,
  Bookmark,
  Share2,
  ChevronDown,
  ChevronUp,
  Pencil,
  Check,
  BookOpen,
  Lightbulb,
  ArrowRight,
  Sparkles
} from "lucide-react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

interface GuidanceExperienceProps {
  emotion: string
  situation: string
}

const guidanceData: Record<string, {
  verse: { surah: string; ayah: number; arabic: string; translation: string }
  tafsir: string
  reflectionPrompts: string[]
  relatedThemes: string[]
  color: string
}> = {
  anxious: {
    verse: {
      surah: "Al-Baqarah",
      ayah: 286,
      arabic: "لَا يُكَلِّفُ اللَّهُ نَفْسًا إِلَّا وُسْعَهَا ۚ لَهَا مَا كَسَبَتْ وَعَلَيْهَا مَا اكْتَسَبَتْ",
      translation: "Allah does not burden a soul beyond that it can bear."
    },
    tafsir: "This profound verse serves as a divine guarantee that every trial you face is within your capacity to handle. Allah, in His infinite wisdom, knows your strengths better than you know yourself. When anxiety overwhelms you, remember that this test is precisely calibrated for your growth.",
    reflectionPrompts: [
      "What specific burden feels overwhelming right now?",
      "How might this challenge be preparing you for something greater?",
      "What would trusting Allah's plan look like in this moment?"
    ],
    relatedThemes: ["patience", "trust", "strength"],
    color: "from-violet-muted to-teal-muted"
  },
  grateful: {
    verse: {
      surah: "Ibrahim",
      ayah: 7,
      arabic: "لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ",
      translation: "If you are grateful, I will surely increase you [in favor]."
    },
    tafsir: "This verse establishes a beautiful divine principle: gratitude is not just a passive state but an active force that multiplies blessings. When we acknowledge Allah's gifts with sincere appreciation, we open channels for more abundance.",
    reflectionPrompts: [
      "What blessing are you most grateful for today?",
      "How can you express this gratitude through action?",
      "Who in your life deserves your thanks?"
    ],
    relatedThemes: ["abundance", "gratitude", "peace"],
    color: "from-gold-muted to-rose-muted"
  },
  lost: {
    verse: {
      surah: "Ad-Duha",
      ayah: 7,
      arabic: "وَوَجَدَكَ ضَالًّا فَهَدَىٰ",
      translation: "And He found you lost and guided [you]."
    },
    tafsir: "This verse carries a universal message for every believer. Allah found the Prophet searching for truth and guided him. Similarly, feeling lost is often the first step toward finding divine guidance. Your confusion is not abandonment - it's an invitation to seek.",
    reflectionPrompts: [
      "What direction in life feels most unclear right now?",
      "What small step could you take toward clarity?",
      "How has Allah guided you through confusion before?"
    ],
    relatedThemes: ["guidance", "hope", "trust"],
    color: "from-teal-muted to-violet-muted"
  },
  hopeful: {
    verse: {
      surah: "Az-Zumar",
      ayah: 53,
      arabic: "قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ",
      translation: "Say, 'O My servants who have transgressed against themselves, do not despair of the mercy of Allah.'"
    },
    tafsir: "Perhaps the most hopeful verse in the entire Quran. Allah addresses those who feel they've failed, who carry the weight of their mistakes, and tells them directly: do not despair. His mercy is vaster than any sin.",
    reflectionPrompts: [
      "What hope is blooming in your heart?",
      "How can you nurture this hope through action?",
      "What past difficulty taught you to hope?"
    ],
    relatedThemes: ["mercy", "hope", "gratitude"],
    color: "from-gold-muted to-teal-muted"
  },
  struggling: {
    verse: {
      surah: "Al-Inshirah",
      ayah: 6,
      arabic: "إِنَّ مَعَ الْعُسْرِ يُسْرًا",
      translation: "Indeed, with hardship [will be] ease."
    },
    tafsir: "Notice the structure: ease comes WITH hardship, not just after it. This means that even in your darkest moments, relief is already present, often in forms we don't immediately recognize. The verse is repeated twice in this surah for emphasis.",
    reflectionPrompts: [
      "What ease exists alongside your current difficulty?",
      "How might this struggle be shaping you?",
      "What would you tell someone else facing this challenge?"
    ],
    relatedThemes: ["patience", "hope", "strength"],
    color: "from-rose-muted to-gold-muted"
  },
  peaceful: {
    verse: {
      surah: "Ar-Ra'd",
      ayah: 28,
      arabic: "أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ",
      translation: "Unquestionably, by the remembrance of Allah hearts find rest."
    },
    tafsir: "The Arabic word 'tatma'innu' describes a deep, settled peace - not the fleeting happiness of worldly success, but a profound tranquility that anchors the soul. This verse reveals the secret to lasting peace: connection with the Divine.",
    reflectionPrompts: [
      "What brought you this feeling of peace?",
      "How can you cultivate more moments like this?",
      "What does remembrance of Allah look like in your daily life?"
    ],
    relatedThemes: ["peace", "gratitude", "guidance"],
    color: "from-teal-muted to-gold-muted"
  },
  default: {
    verse: {
      surah: "Al-Isra",
      ayah: 82,
      arabic: "وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ",
      translation: "And We send down of the Quran that which is healing and mercy for the believers."
    },
    tafsir: "The Quran itself is described as both healing (shifa) and mercy (rahma). It heals the spiritual diseases of the heart - doubt, anxiety, arrogance, despair - and provides mercy through guidance, comfort, and connection to the Divine.",
    reflectionPrompts: [
      "What healing do you seek from the Quran today?",
      "How has the Quran provided mercy in your life?",
      "What verse has touched your heart most deeply?"
    ],
    relatedThemes: ["guidance", "peace", "hope"],
    color: "from-teal-muted to-violet-muted"
  }
}

export function GuidanceExperience({ emotion, situation }: GuidanceExperienceProps) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [showTafsir, setShowTafsir] = useState(false)
  const [reflection, setReflection] = useState("")
  const [savedReflection, setSavedReflection] = useState(false)
  const [loading, setLoading] = useState(true)

  const guidance = guidanceData[emotion] || guidanceData.default

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 1200)
    return () => clearTimeout(timer)
  }, [])

  const handleSaveReflection = () => {
    if (reflection.trim()) {
      setSavedReflection(true)
    }
  }

  if (loading) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="flex flex-col items-center justify-center min-h-[400px] space-y-4"
      >
        <div className="relative">
          <div className="w-16 h-16 rounded-full border-4 border-secondary" />
          <div className="absolute inset-0 w-16 h-16 rounded-full border-4 border-primary border-t-transparent animate-spin" />
        </div>
        <div className="text-center space-y-1">
          <p className="text-base font-semibold text-foreground">Seeking guidance...</p>
          <p className="text-sm text-muted-foreground">Connecting your heart to divine wisdom</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-2xl mx-auto space-y-5"
    >
      {/* Context Display */}
      {(emotion || situation) && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-4 rounded-2xl bg-gradient-to-r from-secondary to-muted border border-border"
        >
          <p className="text-sm text-muted-foreground">
            <span className="font-bold text-foreground">You shared:</span>{" "}
            {emotion && <span className="capitalize text-primary font-semibold">{emotion}</span>}
            {emotion && situation && " — "}
            {situation && <span>&ldquo;{situation}&rdquo;</span>}
          </p>
        </motion.div>
      )}

      {/* Main Verse Card */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        <div className="h-1.5 bg-gradient-to-r from-primary via-teal to-accent" />

        <div className="p-5 md:p-6 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-accent" />
              <span className="text-xs md:text-sm font-semibold text-muted-foreground">
                Divine guidance for your heart
              </span>
            </div>
            <span className="px-2.5 py-1 rounded-xl bg-primary/10 text-primary text-xs font-bold">
              {guidance.verse.surah} : {guidance.verse.ayah}
            </span>
          </div>

          {/* Arabic Text */}
          <div className={cn("py-6 px-5 rounded-2xl bg-gradient-to-br border border-primary/10", guidance.color)}>
            <p
              className="text-2xl md:text-3xl lg:text-4xl text-center leading-[2.2] text-foreground"
              style={{ fontFamily: "var(--font-arabic)" }}
            >
              {guidance.verse.arabic}
            </p>
          </div>

          <p className="text-base md:text-lg text-foreground/90 font-serif italic leading-relaxed text-center">
            &ldquo;{guidance.verse.translation}&rdquo;
          </p>

          {/* Audio Controls */}
          <div className="flex items-center justify-center gap-3 pt-2">
            <motion.button
              whileTap={{ scale: 0.93 }}
              onClick={() => setIsPlaying(!isPlaying)}
              className={cn(
                "flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold transition-all duration-200 text-sm",
                isPlaying
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? "Pause" : "Listen"}</span>
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.88 }}
              onClick={() => setIsBookmarked(!isBookmarked)}
              className={cn(
                "p-2.5 rounded-xl transition-all duration-200",
                isBookmarked
                  ? "bg-gold-muted text-accent"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              )}
            >
              <Bookmark className={cn("w-5 h-5", isBookmarked && "fill-current")} />
            </motion.button>

            <motion.button
              whileTap={{ scale: 0.88 }}
              className="p-2.5 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors"
            >
              <Share2 className="w-5 h-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Tafsir Section */}
      <div className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
        <button
          onClick={() => setShowTafsir(!showTafsir)}
          className="w-full p-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
        >
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-4 h-4 text-primary" />
            <span className="font-semibold text-foreground text-sm">Understanding (Tafsir)</span>
          </div>
          {showTafsir ? (
            <ChevronUp className="w-4 h-4 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-4 h-4 text-muted-foreground" />
          )}
        </button>

        <AnimatePresence>
          {showTafsir && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 border-t border-border">
                <p className="text-sm text-foreground/80 leading-relaxed pt-4">
                  {guidance.tafsir}
                </p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Reflection Section */}
      <div className="rounded-2xl border border-border bg-card p-5 space-y-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          <Lightbulb className="w-4 h-4 text-accent" />
          <h3 className="font-bold text-foreground text-sm">Reflect &amp; Internalize</h3>
        </div>

        <div className="space-y-2.5">
          <p className="text-xs text-muted-foreground font-semibold">Consider these questions:</p>
          <ul className="space-y-2">
            {guidance.reflectionPrompts.map((prompt, index) => (
              <motion.li
                key={index}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className="flex items-start gap-2.5 text-sm text-foreground/80"
              >
                <span className="w-5 h-5 rounded-lg bg-primary/10 text-primary text-xs font-bold flex items-center justify-center flex-shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <span>{prompt}</span>
              </motion.li>
            ))}
          </ul>
        </div>

        <div className="space-y-3 pt-3 border-t border-border">
          <label className="text-xs font-bold text-foreground">Your reflection:</label>
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            disabled={savedReflection}
            placeholder="Write your thoughts, insights, or how this verse speaks to your situation..."
            className={cn(
              "w-full min-h-[100px] p-4 rounded-xl bg-secondary/50 border border-border text-foreground text-sm placeholder:text-muted-foreground/60 resize-none focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow",
              savedReflection && "opacity-75"
            )}
          />

          {!savedReflection ? (
            <motion.button
              whileTap={{ scale: reflection.trim() ? 0.95 : 1 }}
              onClick={handleSaveReflection}
              disabled={!reflection.trim()}
              className={cn(
                "flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold transition-all duration-200 text-sm",
                reflection.trim()
                  ? "bg-gradient-to-r from-primary to-teal text-white shadow-sm hover:opacity-90"
                  : "bg-muted text-muted-foreground cursor-not-allowed"
              )}
            >
              <Pencil className="w-4 h-4" />
              <span>Save Reflection</span>
            </motion.button>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="flex items-center gap-2 text-primary"
            >
              <Check className="w-4 h-4" />
              <span className="text-sm font-semibold">Reflection saved to your journal</span>
            </motion.div>
          )}
        </div>
      </div>

      {/* Related Themes */}
      <div className="space-y-3">
        <h3 className="font-bold text-foreground text-sm">Continue Your Journey</h3>
        <div className="flex flex-wrap gap-2">
          {guidance.relatedThemes.map((theme) => (
            <motion.div key={theme} whileTap={{ scale: 0.95 }}>
              <Link
                href={`/collections/${theme}`}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors text-sm font-semibold"
              >
                <span className="capitalize">{theme}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Continue CTA */}
      <div className="p-5 rounded-2xl bg-gradient-to-br from-teal-muted to-violet-muted border border-primary/15 space-y-3 shadow-sm">
        <h3 className="font-bold text-foreground text-sm">Keep the Connection</h3>
        <p className="text-sm text-muted-foreground">
          Let this guidance sink in. Consider reading more of Surah {guidance.verse.surah},
          or continue exploring verses on similar themes.
        </p>
        <div className="flex flex-wrap gap-2.5">
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link
              href="/collections"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-primary to-teal text-white font-semibold transition-all text-sm shadow-sm hover:opacity-90"
            >
              <BookOpen className="w-4 h-4" />
              <span>Explore Collections</span>
            </Link>
          </motion.div>
          <motion.div whileTap={{ scale: 0.95 }}>
            <Link
              href="/reflections"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-card text-foreground border border-border font-semibold hover:bg-secondary transition-all text-sm"
            >
              <Pencil className="w-4 h-4" />
              <span>View Journal</span>
            </Link>
          </motion.div>
        </div>
      </div>
    </motion.div>
  )
}
