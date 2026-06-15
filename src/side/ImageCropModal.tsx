import { useCallback, useState } from "react"
import Cropper from "react-easy-crop"
import { Dialog, DialogContent } from "../components/ui/dialog"
import { getCroppedImg } from "../lib/cropImage.tsx"

type CroppedImage = {
  blob: Blob
  preview: string
}

type Props = {
  open: boolean
  imageSrc: string | null
  onClose: () => void
  onConfirm: (cropped: CroppedImage) => void
}

export function ImageCropModal({
  open,
  imageSrc,
  onClose,
  onConfirm,
}: Props) {
  const [crop, setCrop] = useState({ x: 0, y: 0 })
  const [zoom, setZoom] = useState(1)
  const [croppedAreaPixels, setCroppedAreaPixels] =
    useState<any>(null)

  const onCropComplete = useCallback(
    (_: any, croppedPixels: any) => {
      setCroppedAreaPixels(croppedPixels)
    },
    []
  )

  async function handleConfirm() {
    if (!imageSrc || !croppedAreaPixels) return
    const cropped = await getCroppedImg(imageSrc, croppedAreaPixels)
    onConfirm(cropped)
    onClose()
  }

  if (!imageSrc) return null

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[420px] bg-zinc-900 text-zinc-100 space-y-4
          border border-zinc-700
          shadow-xl
          max-w-md z-50">
        <div className="relative w-full h-[300px] bg-black">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={4 / 3}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={onCropComplete}
          />
        </div>

        <button
          onClick={handleConfirm}
          className="mt-4 w-full bg-primary text-primary-foreground rounded-md py-2"
        >
          Confirmar corte
        </button>
      </DialogContent>
    </Dialog>
  )
}