import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { getImage } from "../lib/imageDB.tsx"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { HexagonBadge } from "./element/HexagonBadge.tsx"
import { SkullBadge } from "./element/SkullBadge.tsx"

type Character = {
  id: string
  name: string
  bonus: number
  isEnemy: boolean
  avatar: string | null
  initiative?: number
}

type InitiativeCardProps = {
  character: Character
  onRemove: () => void
}

export function InitiativeCard({ character, onRemove }: InitiativeCardProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: character.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  }

  /* ---------- carregar imagem do IndexedDB ---------- */
  useEffect(() => {
    let active = true
    let objectUrl: string | null = null

    async function loadImage() {
      if (!character.avatar) {
        setImageUrl(null)
        return
      }

      const blob = await getImage(character.avatar)
      if (!blob || !active) return

      objectUrl = URL.createObjectURL(blob)
      setImageUrl(objectUrl)
    }

    loadImage()

    return () => {
      active = false
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    }
  }, [character.avatar])

  /* ---------- badge de iniciativa ---------- */
  const initiativeValue = character.initiative ?? "—"

  /* ---------- render ---------- */
  return (
    <div
      ref={setNodeRef}
      style={style} // <-- transform do dnd-kit
      {...attributes}
      {...listeners}
      className={`
        relative w-full max-w-4xl mx-auto
        cursor-grab
        ${isDragging ? "z-50" : ""}
      `}
    >
      {/* 👇 SOMENTE VISUAL */}
      <motion.div
        layoutId={character.id}
        animate={{
          scale: isDragging ? 1.04 : 1,
          boxShadow: isDragging
            ? "0 24px 48px rgba(0,0,0,0.4)"
            : "0 2px 8px rgba(0,0,0,0.15)",
          filter: isDragging ? "brightness(1.05)" : "none",
        }}
        transition={{
          type: "spring",
          stiffness: 260,
          damping: 20,
        }}
        className="relative rounded-lg border bg-card shadow-sm h-28 overflow-visible"
      >

          {/* imagem */}
          {imageUrl && (
            <img
              src={imageUrl}
              alt={character.name}
              className="absolute inset-0 w-full h-full object-cover z-0 rounded-lg"
            />
          )}

          {/* overlay */}
          <div className="absolute inset-0 bg-black/40 z-10 pointer-events-none rounded-lg pointer-events-none" />

          {/* wrapper da badge */}
          <div
            className="
              absolute left-0 top-1/2
              -translate-x-1/2 -translate-y-1/2
              z-30
              w-14 h-14
              flex items-center justify-center
            "
          >

            {character.isEnemy ? (
              <SkullBadge className="absolute inset-0" />
            ) : (
              <HexagonBadge className="absolute inset-0" />
            )}

            {/* número da iniciativa */}
            <motion.span
              key={initiativeValue}
              initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
              className="relative z-10 font-bold text-xl text-black"
            >
              {initiativeValue}
            </motion.span>

            {/* badge bônus (já corrigida) */}
            {typeof character.bonus === "number" && character.bonus !== 0 && (
              <div
                className={`
                  absolute -top-1 -right-1
                  min-w-[1.25rem] h-5 px-1
                  rounded-full
                  flex items-center justify-center
                  text-[0.65rem] font-bold text-white
                  shadow
                  ${character.bonus > 0 ? "bg-emerald-600" : "bg-red-600"}
                `}
              >
                {character.bonus > 0 ? `+${character.bonus}` : character.bonus}
              </div>
            )}
          </div>

          {/* botão remover */}
          <button
            onClick={onRemove}
            onPointerDown={e => e.stopPropagation()}
            className="
              absolute top-2 right-2
              bg-white text-black
              rounded-full w-7 h-7
              flex items-center justify-center
              text-sm shadow
              z-30
              pointer-events-auto
            "
          >
            ✕
          </button>

          {/* conteúdo */}
          <div className="relative z-20 flex items-end h-full py-3 pr-3 pl-8">
            <div className="text-white font-semibold text-lg leading-tight">
              {character.name}
            </div>
          </div>
      </motion.div>
    </div>
  )
}