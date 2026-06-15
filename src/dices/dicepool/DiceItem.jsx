import { motion, useAnimationControls } from "framer-motion"
import { useEffect, useRef, useMemo } from "react"

const HOLD_TIME = 300

export default function DiceItem({
  id,
  value,
  rolling,
  sides,
  DiceComponent,
  rerollDie,
  removeDie,
  totalDice, // 👈 NOVO
}) {
  const controls = useAnimationControls()
  const holdTimeout = useRef(null)

  // =========================
  // 📐 ESCALAS
  // =========================

  const baseScale = useMemo(() => {
    const map = {
      4: 1.15,
      6: 1.0,
      8: 1.05,
      10: 1.1,
      12: 1.1,
      20: 1.15,
    }
    return map[sides] ?? 1
  }, [sides])

  const globalScale = useMemo(() => {
    if (totalDice <= 3) return 1.4
    if (totalDice <= 5) return 1.25
    if (totalDice <= 8) return 1.1
    if (totalDice <= 12) return 0.95
    return 0.85
  }, [totalDice])

  const finalScale = baseScale * globalScale

  // =========================
  // 🎞️ ANIMAÇÃO AO ROLAR
  // =========================
  useEffect(() => {
    controls.start({
      scale: finalScale,
      opacity: 1,
      rotate: rolling ? 360 : 0,
      transition: {
        rotate: { duration: 0.4 },
        scale: { duration: 0.12 },
      },
    })
  }, [rolling, controls, finalScale])

  // =========================
  // 🖱️ INTERAÇÕES
  // =========================
  function handleMouseDown() {
    holdTimeout.current = setTimeout(() => {
      controls.start({
        x: [-4, 4, -3, 3, 0],
        boxShadow: [
          "0 0 0px rgba(59,130,246,0)",
          "0 0 12px rgba(59,130,246,0.8)",
          "0 0 0px rgba(59,130,246,0)",
        ],
        transition: { duration: 0.15 },
      })

      rerollDie(id, controls)
      holdTimeout.current = null
    }, HOLD_TIME)
  }

  function handleMouseUp() {
    if (holdTimeout.current) {
      clearTimeout(holdTimeout.current)
      removeDie(id)
    }
  }

  function cancelHold() {
    if (holdTimeout.current) {
      clearTimeout(holdTimeout.current)
      holdTimeout.current = null
    }
  }

  // =========================
  // 🧱 RENDER
  // =========================
  return (
    <motion.div
      animate={controls}
      initial={{ scale: 0.8, opacity: 0 }}
      whileTap={{ scale: finalScale * 1.05 }}
      transition={{ duration: 0.15 }}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      onMouseLeave={cancelHold}
      className="cursor-pointer select-none"
      style={{ scale: finalScale }}
    >
      <DiceComponent
        value={value}
        sides={sides}
        className="w-16 h-16"
      />
    </motion.div>
  )
}