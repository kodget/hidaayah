"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Search, ChevronRight, Star } from "lucide-react"
import { motion } from "framer-motion"

const surahs = [
  { number: 1, name: "Al-Fatihah", arabicName: "الفاتحة", meaning: "The Opening", verses: 7, type: "Meccan", juz: 1 },
  { number: 2, name: "Al-Baqarah", arabicName: "البقرة", meaning: "The Cow", verses: 286, type: "Medinan", juz: 1 },
  { number: 3, name: "Ali 'Imran", arabicName: "آل عمران", meaning: "Family of Imran", verses: 200, type: "Medinan", juz: 3 },
  { number: 4, name: "An-Nisa", arabicName: "النساء", meaning: "The Women", verses: 176, type: "Medinan", juz: 4 },
  { number: 5, name: "Al-Ma'idah", arabicName: "المائدة", meaning: "The Table Spread", verses: 120, type: "Medinan", juz: 6 },
  { number: 36, name: "Ya-Sin", arabicName: "يس", meaning: "Ya Sin", verses: 83, type: "Meccan", juz: 22 },
  { number: 55, name: "Ar-Rahman", arabicName: "الرحمن", meaning: "The Most Merciful", verses: 78, type: "Medinan", juz: 27 },
  { number: 56, name: "Al-Waqi'ah", arabicName: "الواقعة", meaning: "The Inevitable", verses: 96, type: "Meccan", juz: 27 },
  { number: 67, name: "Al-Mulk", arabicName: "الملك", meaning: "The Sovereignty", verses: 30, type: "Meccan", juz: 29 },
  { number: 112, name: "Al-Ikhlas", arabicName: "الإخلاص", meaning: "The Sincerity", verses: 4, type: "Meccan", juz: 30 },
  { number: 113, name: "Al-Falaq", arabicName: "الفلق", meaning: "The Daybreak", verses: 5, type: "Meccan", juz: 30 },
  { number: 114, name: "An-Nas", arabicName: "الناس", meaning: "Mankind", verses: 6, type: "Meccan", juz: 30 },
]

const popularSurahs = [1, 36, 55, 67, 112]

interface SurahListProps {
  onSelectSurah: (surahNumber: number) => void
}

export function SurahList({ onSelectSurah }: SurahListProps) {
  const [searchQuery, setSearchQuery] = useState("")
  const [filter, setFilter] = useState<"all" | "meccan" | "medinan">("all")

  const filteredSurahs = surahs.filter((surah) => {
    const matchesSearch =
      surah.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
      surah.arabicName.includes(searchQuery) ||
      surah.number.toString().includes(searchQuery)

    const matchesFilter =
      filter === "all" ||
      surah.type.toLowerCase() === filter

    return matchesSearch && matchesFilter
  })

  const popular = surahs.filter(s => popularSurahs.includes(s.number))

  return (
    <div className="space-y-6">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by name, number, or meaning..."
          className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-shadow"
        />
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2">
        {(["all", "meccan", "medinan"] as const).map((f) => (
          <motion.button
            key={f}
            whileTap={{ scale: 0.95 }}
            onClick={() => setFilter(f)}
            className={cn(
              "px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200",
              filter === f
                ? "bg-gradient-to-r from-primary to-teal text-white shadow-sm"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            )}
          >
            {f.charAt(0).toUpperCase() + f.slice(1)}
          </motion.button>
        ))}
      </div>

      {/* Popular Surahs */}
      {!searchQuery && filter === "all" && (
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-accent" />
            <h2 className="text-sm font-bold text-foreground">Popular Surahs</h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {popular.map((surah, index) => (
              <motion.button
                key={surah.number}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.07 }}
                whileHover={{ y: -2, boxShadow: "0 8px 20px -4px oklch(0 0 0 / 0.10)" }}
                whileTap={{ scale: 0.96 }}
                onClick={() => onSelectSurah(surah.number)}
                className="p-4 rounded-2xl bg-gradient-to-br from-card to-teal-muted border border-teal/15 text-left transition-all duration-200"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground font-semibold">Surah {surah.number}</p>
                    <p className="font-bold text-foreground text-sm">{surah.name}</p>
                  </div>
                  <p className="text-lg text-foreground/80" style={{ fontFamily: "var(--font-arabic)" }}>
                    {surah.arabicName}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      )}

      {/* All Surahs */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-foreground">
          {searchQuery ? `Results (${filteredSurahs.length})` : "All Surahs"}
        </h2>
        <div className="space-y-2">
          {filteredSurahs.map((surah, index) => (
            <motion.button
              key={surah.number}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.04 }}
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => onSelectSurah(surah.number)}
              className="w-full p-4 rounded-2xl bg-card border border-border flex items-center justify-between gap-4 transition-all duration-200 hover:border-primary/30 hover:shadow-sm group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary/10 to-teal/10 text-primary flex items-center justify-center font-bold text-sm flex-shrink-0">
                  {surah.number}
                </div>
                <div className="text-left">
                  <p className="font-bold text-foreground">{surah.name}</p>
                  <p className="text-xs text-muted-foreground">
                    {surah.meaning} &middot; {surah.verses} verses
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <p
                  className="text-xl text-foreground/80 hidden sm:block"
                  style={{ fontFamily: "var(--font-arabic)" }}
                >
                  {surah.arabicName}
                </p>
                <span className={cn(
                  "px-2 py-1 rounded-lg text-xs font-bold hidden md:block",
                  surah.type === "Meccan"
                    ? "bg-teal-muted text-teal"
                    : "bg-gold-muted text-accent"
                )}>
                  {surah.type}
                </span>
                <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </div>
            </motion.button>
          ))}
        </div>

        {filteredSurahs.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">No surahs found matching your search.</p>
          </div>
        )}
      </div>
    </div>
  )
}
