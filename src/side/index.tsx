import { useEffect, useState } from "react"
import InitiativeModal from "./InitiativeModal.tsx"
import { InitiativeCard } from "./InitiativeCard.tsx"
import { deleteImage } from "../lib/imageDB.tsx"
import {
  DndContext,
  closestCenter,
  DragEndEvent,
} from "@dnd-kit/core"
import { restrictToVerticalAxis, restrictToParentElement  } from "@dnd-kit/modifiers"
import {
  SortableContext,
  verticalListSortingStrategy,
  arrayMove,
} from "@dnd-kit/sortable"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
  faDiceD20,
  faPersonCirclePlus,
} from "@fortawesome/free-solid-svg-icons"

import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "../components/ui/tooltip.tsx"
import { motion, useAnimationControls } from "framer-motion"


const STORAGE_KEY = "initiative-tracker"


export default function InitiativeTracker() {
  const [characters, setCharacters] = useState([])
  const [open, setOpen] = useState(false)
  const diceControls = useAnimationControls()
  const canRoll = characters.length > 0


  // Load from localStorage
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored) {
      setCharacters(JSON.parse(stored))
    }
  }, [])

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(characters))
  }, [characters])

  function addCharacter(character) {
    setCharacters(prev => [...prev, character])
  }

  function removeCharacter(character) {
    if (character.avatar) {
      deleteImage(character.avatar)
    }

    setCharacters(prev => prev.filter(c => c.id !== character.id))
  }

  async function rollInitiative() {
    if (!canRoll) return

    diceControls.start({
      rotate: 360,
      transition: { duration: 0.6, ease: "easeInOut" },
    })

    const rolled = characters
      .map(c => ({
        ...c,
        initiative: Math.floor(Math.random() * 20) + 1 + (c.bonus || 0),
      }))
      .sort((a, b) => b.initiative - a.initiative)

    setCharacters(rolled)
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over || active.id === over.id) return

    setCharacters(prev => {
      const oldIndex = prev.findIndex(c => c.id === active.id)
      const newIndex = prev.findIndex(c => c.id === over.id)
      return arrayMove(prev, oldIndex, newIndex)
    })
  }

  return (
    <div className="w-full max-w-4xl mx-auto p-6
      flex-1
      overflow-y-auto
      space-y-2
      pr-5
    ">
      <div className="flex items-center justify-between">
        <h2 className="text-xl text-light font-semibold">Iniciativa</h2>

        <div className="flex gap-2">
          {/* Rolar iniciativa */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={rollInitiative}
                disabled={!canRoll}
                className={`
                  w-10 h-10
                  flex items-center justify-center
                  rounded-md
                  bg-primary
                  transition
                  ${
                    canRoll
                      ? "hover:brightness-110"
                      : "opacity-50 cursor-not-allowed"
                  }
                `}
              >
                <motion.div
                  animate={diceControls}
                  className="text-white"
                >
                  <FontAwesomeIcon icon={faDiceD20} />
                </motion.div>
              </button>
            </TooltipTrigger>

            <TooltipContent>
              {canRoll
                ? "Rolar iniciativa"
                : "Adicione personagens para rolar"}
            </TooltipContent>
          </Tooltip>

          {/* Adicionar personagem */}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={() => setOpen(true)}
                className="
                  w-10 h-10
                  flex items-center justify-center
                  rounded-md
                  border
                  bg-light
                  hover:bg-muted
                  transition
                "
              >
                <FontAwesomeIcon icon={faPersonCirclePlus} />
              </button>
            </TooltipTrigger>

            <TooltipContent>
              Adicionar personagem
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
      
      <DndContext
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
        modifiers={[restrictToVerticalAxis, restrictToParentElement]}
      >
        <SortableContext
          items={characters.map(c => c.id)}
          strategy={verticalListSortingStrategy}
        >
          <div
            className="
              flex-1
              space-y-2
              pr-1
              pl-8
            "
          >
            {characters.map(character => (
              <InitiativeCard
                key={character.id}
                character={character}
                onRemove={() => removeCharacter(character)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>


      <InitiativeModal
        open={open}
        onOpenChange={setOpen}
        onAddCharacter={addCharacter}
      />
    </div>
  )
}
