// Shrinks and crops a chosen photo to ID-photo size (240 x 300) so it stays small in browser storage.
export function resizePhoto(file, width = 240, height = 300) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith('image/')) {
      reject(new Error('Please choose an image file (JPG or PNG).'))
      return
    }
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const canvas = document.createElement('canvas')
      canvas.width = width
      canvas.height = height
      const scale = Math.max(width / img.width, height / img.height) // fill the frame, crop the overflow
      const w = img.width * scale
      const h = img.height * scale
      canvas.getContext('2d').drawImage(img, (width - w) / 2, (height - h) / 2, w, h)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('That image could not be read. Try another file.'))
    }
    img.src = url
  })
}
