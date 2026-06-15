import { useState } from "react"
import { AnimatePresence } from "framer-motion"
import { Button } from "../../components/ui/button"

import DiceItem from "./DiceItem"
import DiceD4 from "../dicetypes/DiceD4.tsx"
import DiceD6 from "../dicetypes/DiceD6"
import DiceD8 from "../dicetypes/DiceD8.tsx"
import DiceD10 from "../dicetypes/DiceD10"
import DiceD12 from "../dicetypes/DiceD12"
import DiceD20 from "../dicetypes/DiceD20"

// =========================
// 🎲 MAPA DE DADOS
// =========================
const diceComponents = {
  4: DiceD4,
  6: DiceD6,
  8: DiceD8,
  10: DiceD10,
  12: DiceD12,
  20: DiceD20,
}

type Die = {
  id: string
  sides: number
  value: number
}

export default function DiceRoller() {
  const [dice, setDice] = useState<Die[]>([])
  const [rolling, setRolling] = useState(false)

  // =========================
  // ➕ ADICIONAR DADO
  // =========================
  function addDie(sides: number) {
    setDice(prev => [
      ...prev,
      {
        id: crypto.randomUUID(),
        sides,
        value: Math.floor(Math.random() * sides) + 1,
      },
    ])
  }

  // =========================
  // 🔁 ROLAR TODOS
  // =========================
  function rollDice() {
    if (dice.length === 0) return

    setRolling(true)

    setDice(prev =>
      prev.map(die => ({
        ...die,
        value: Math.floor(Math.random() * die.sides) + 1,
      }))
    )

    setTimeout(() => setRolling(false), 400)
  }

  // =========================
  // 🔄 REROLL INDIVIDUAL
  // =========================
  function rerollDie(id: string, controls: any) {
    controls.start({
      x: [-4, 4, -3, 3, 0],
      boxShadow: [
        "0 0 0px rgba(59,130,246,0)",
        "0 0 12px rgba(59,130,246,0.8)",
        "0 0 0px rgba(59,130,246,0)",
      ],
      transition: { duration: 0.15 },
    })

    setDice(prev =>
      prev.map(d =>
        d.id === id
          ? { ...d, value: Math.floor(Math.random() * d.sides) + 1 }
          : d
      )
    )
  }

  // =========================
  // ❌ REMOVER DADO
  // =========================
  function removeDie(id: string) {
    setDice(prev => prev.filter(d => d.id !== id))
  }

  // =========================
  // 🧮 TOTAL
  // =========================
  const total = dice.reduce((sum, d) => sum + d.value, 0)

  // =========================
  // 🖥️ UI
  // =========================
  return (
    <div className="w-full flex-1 min-h-0 flex flex-col p-6">

      {/* HEADER */}
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold">Rolador de Dados</h1>
      </div>

      {/* DADOS */}
      <div className="relative flex-1 flex items-center justify-center">
        {dice.length === 0 ? (
          <div className="text-muted-foreground text-lg select-none">
            Nenhum dado adicionado
          </div>
        ) : (
          <div className="flex flex-wrap gap-6 justify-center">
            <AnimatePresence>
              {dice.map(die => {
                const DiceComponent = diceComponents[die.sides]

                return (
                  <DiceItem
                    key={die.id}
                    id={die.id}
                    value={die.value}
                    sides={die.sides}
                    DiceComponent={DiceComponent}
                    rolling={rolling}
                    rerollDie={rerollDie}
                    removeDie={removeDie}
                  />
                )
              })}
            </AnimatePresence>
          </div>
        )}

        {/* TOTAL */}
        <div className="absolute bottom-2 right-4 text-lg font-bold">
          Total: {total}
        </div>
      </div>

      <hr className="my-4 border-muted" />

      {/* BOTÕES */}
      <div className="flex flex-col gap-4 items-center">

        {/* dados */}
        <div className="flex flex-wrap gap-3 justify-center">
          {[4, 6, 8, 10, 12, 20].map(d => (
            <Button
              key={d}
              variant="outline"
              onClick={() => addDie(d)}
            >
              D{d}
            </Button>
          ))}

          {/* placeholder do modificador */}
          <Button variant="outline">
            +−
          </Button>
        </div>

        {/* rolar */}
        <Button size="lg" onClick={rollDice}>
          Rolar
        </Button>
      </div>
    </div>
  )
}