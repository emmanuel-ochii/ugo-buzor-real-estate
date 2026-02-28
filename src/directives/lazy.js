const lazy = {
  mounted(el, binding) {
    const source = binding.value
    if (!source) {
      return
    }

    el.setAttribute('data-src', source)

    const loadImage = () => {
      const dataSrc = el.getAttribute('data-src')
      if (dataSrc) {
        el.src = dataSrc
      }
    }

    if (!('IntersectionObserver' in window)) {
      loadImage()
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            loadImage()
            observer.unobserve(el)
          }
        })
      },
      { threshold: 0.15 }
    )

    observer.observe(el)
    el._lazyObserver = observer
  },
  unmounted(el) {
    if (el._lazyObserver) {
      el._lazyObserver.disconnect()
    }
  }
}

export default lazy
