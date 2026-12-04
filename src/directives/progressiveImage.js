const imageListeners = new WeakMap()

function clearListeners(image) {
  const handlers = imageListeners.get(image)
  if (!handlers) return

  image.removeEventListener('load', handlers.onLoad)
  image.removeEventListener('error', handlers.onError)
  imageListeners.delete(image)
}

function setImageState(image, state) {
  image.dataset.progressiveImage = state
  clearListeners(image)
}

export const progressiveImage = {
  beforeMount(image) {
    const onLoad = () => setImageState(image, 'loaded')
    const onError = () => setImageState(image, 'error')

    image.dataset.progressiveImage = image.complete ? (image.naturalWidth ? 'loaded' : 'error') : 'pending'
    if (image.complete) return

    imageListeners.set(image, { onLoad, onError })
    image.addEventListener('load', onLoad)
    image.addEventListener('error', onError)
  },

  mounted(image) {
    if (image.complete) {
      setImageState(image, image.naturalWidth ? 'loaded' : 'error')
    }
  },

  beforeUnmount(image) {
    clearListeners(image)
  },
}
