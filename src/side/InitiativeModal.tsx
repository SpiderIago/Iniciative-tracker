import { useState } from "react"
import { Dialog, DialogContent } from "../components/ui/dialog"
import { ImageCropModal } from "./ImageCropModal.tsx"
import { saveImage } from "../lib/imageDB.tsx"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faUserShield, faSkull } from "@fortawesome/free-solid-svg-icons"

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  onAddCharacter: (character: any) => void
}

type CroppedImage = {
  blob: Blob
  preview: string
}

export default function InitiativeModal({
  open,
  onOpenChange,
  onAddCharacter,
}: Props) {
  const [name, setName] = useState("")
  const [bonus, setBonus] = useState<number | undefined>(undefined)
  const [actions, setActions] = useState<number | undefined>(undefined)
  const [isEnemy, setIsEnemy] = useState(false)

  const [rawImage, setRawImage] = useState<string | null>(null)
  const [croppedImage, setCroppedImage] = useState<CroppedImage | null>(null)
  const [cropOpen, setCropOpen] = useState(false)

  function resetForm() {
    setName("")
    setBonus(undefined)
    setActions(undefined)
    setIsEnemy(false)
    setRawImage(null)
    setCroppedImage(null)
  }


  function onDropImage(file: File) {
    const reader = new FileReader()
    reader.onload = () => {
      setRawImage(reader.result as string)
      setCropOpen(true)
    }
    reader.readAsDataURL(file)
  }

  async function handleAdd() {
    if (!name.trim()) return
    let QtdAction = 1
    let avatarId = null

    if (croppedImage) {
      avatarId = crypto.randomUUID()
      await saveImage(avatarId, croppedImage.blob)
    }

    if(bonus === undefined){
      setBonus(0)
    }

    if(actions !== undefined){
      QtdAction = actions
    }

    [...Array(QtdAction)].map((_, index) => (
      onAddCharacter({
        id: crypto.randomUUID(),
        name,
        bonus,
        isEnemy,
        avatar: avatarId,
      })
    ))

    reset()
  }

  function reset() {
    setName("")
    setBonus(undefined)
    setActions(undefined)
    setIsEnemy(false)
    setRawImage(null)
    setCroppedImage(null)
    onOpenChange(false)
  }

  return (
    <>
      <Dialog open={open} onOpenChange={isOpen => {
        if (!isOpen) {
          resetForm()
        }
        onOpenChange(isOpen)
      }}>
        <DialogContent className="
          bg-zinc-900 text-zinc-100 space-y-4
          border border-zinc-700
          shadow-xl
          max-w-md z-50
        ">
          {/* Drag & Drop Image */}
          <label
            className="w-full h-40 border-2 border-dashed rounded-md flex items-center justify-center cursor-pointer relative overflow-hidden"
          >
            {croppedImage ? (
              <img
                alt="img"
                src={croppedImage.preview}
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <span className="text-muted-foreground">
                Clique para adicionar imagem
              </span>
            )}

            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={e =>
                e.target.files && onDropImage(e.target.files[0])
              }
            />
          </label>

          <div className="flex items-center gap-2">
            {/* Nome */}
            <input
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="Nome do personagem"
              className="w-full px-3 py-2 rounded-md
                bg-zinc-800 text-zinc-100
                border border-zinc-700
                placeholder:text-zinc-400
                focus:outline-none focus:ring-2 focus:ring-primary"
            />

            {/* Toggle Ally / Enemy */}
            <div className="relative group">
              <button
                type="button"
                onClick={() => setIsEnemy(prev => !prev)}
                className={`
                  w-10 h-10 flex items-center justify-center rounded-md border
                  transition-colors
                  ${isEnemy
                    ? "bg-red-500 text-white border-red-500"
                    : "bg-green-500 text-white border-green-500"}
                `}
              >
                <FontAwesomeIcon
                  icon={isEnemy ? faSkull : faUserShield}
                  className="text-lg"
                />
              </button>

              {/* Tooltip */}
              <div
                className="
                  pointer-events-none
                  absolute bottom-full mb-2 left-1/2 -translate-x-1/2
                  whitespace-nowrap
                  rounded-md bg-black text-white text-xs px-2 py-1
                  opacity-0 group-hover:opacity-100
                  transition-opacity
                  z-50
                "
              >
                {isEnemy ? "Inimigo" : "Aliado"}
              </div>
            </div>
          </div>


          <div className="flex items-center gap-2">
            {/* Bônus */}
            <input
              type="number"
              value={bonus}
              onChange={e => setBonus(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-md
                bg-zinc-800 text-zinc-100
                border border-zinc-700
                placeholder:text-zinc-400
                focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="Bônus de iniciativa"
            />

            {/* Ações */}
            <input
              type="number"
              value={actions}
              onChange={e => setActions(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-md
                bg-zinc-800 text-zinc-100
                border border-zinc-700
                placeholder:text-zinc-400
                focus:outline-none focus:ring-2 focus:ring-primary"
              placeholder="N° de Ações"
            />
          </div>

          <button
            onClick={handleAdd}
            className="w-full bg-primary text-primary-foreground rounded-md py-2"
          >
            Adicionar
          </button>
        </DialogContent>
      </Dialog>

      {/* Crop Modal */}
      <ImageCropModal
        open={cropOpen}
        imageSrc={rawImage}
        onClose={() => setCropOpen(false)}
        onConfirm={setCroppedImage}
      />
    </>
  )
}