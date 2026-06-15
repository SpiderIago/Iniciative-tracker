export async function getCroppedImg(
  imageSrc: string,
  croppedAreaPixels: any
): Promise<{ blob: Blob; preview: string }> {
  const image = await createImage(imageSrc)
  const canvas = document.createElement("canvas")
  const ctx = canvas.getContext("2d")!

  canvas.width = croppedAreaPixels.width
  canvas.height = croppedAreaPixels.height

  ctx.drawImage(
    image,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    croppedAreaPixels.width,
    croppedAreaPixels.height
  )

  return new Promise(resolve => {
    canvas.toBlob(blob => {
      if (!blob) return

      resolve({
        blob,
        preview: URL.createObjectURL(blob),
      })
    }, "image/png")
  })
}

function createImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()
    image.onload = () => resolve(image)
    image.onerror = error => reject(error)
    image.src = url
  })
}