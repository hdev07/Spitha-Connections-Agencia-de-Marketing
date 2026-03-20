import { ref, onMounted, onUnmounted, type Ref } from 'vue'

interface SlideNavigation {
  currentSlide: Ref<number>
  goToSlide: (index: number) => void
}

export function useSlideNavigation(totalSlides: number): SlideNavigation {
  const currentSlide = ref(0)
  let isTransitioning = false

  const navigate = (direction: number): void => {
    if (isTransitioning) return
    const next = currentSlide.value + direction
    if (next < 0 || next >= totalSlides) return
    isTransitioning = true
    currentSlide.value = next
    setTimeout(() => { isTransitioning = false }, 800)
  }

  const goToSlide = (index: number): void => {
    if (isTransitioning || index === currentSlide.value || index < 0 || index >= totalSlides) return
    isTransitioning = true
    currentSlide.value = index
    setTimeout(() => { isTransitioning = false }, 800)
  }

  const handleKeydown = (e: KeyboardEvent): void => {
    if (['s', 'S', 'ArrowDown'].includes(e.key)) { e.preventDefault(); navigate(1) }
    if (['w', 'W', 'ArrowUp'].includes(e.key)) { e.preventDefault(); navigate(-1) }
  }

  const handleWheel = (e: WheelEvent): void => {
    e.preventDefault()
    if (e.deltaY > 0) navigate(1)
    else if (e.deltaY < 0) navigate(-1)
  }

  let touchStartY = 0
  const handleTouchStart = (e: TouchEvent): void => { touchStartY = e.touches[0].clientY }
  const handleTouchEnd = (e: TouchEvent): void => {
    const diff = touchStartY - e.changedTouches[0].clientY
    if (Math.abs(diff) > 50) navigate(diff > 0 ? 1 : -1)
  }

  onMounted(() => {
    window.addEventListener('keydown', handleKeydown)
    window.addEventListener('wheel', handleWheel, { passive: false })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
    window.addEventListener('touchend', handleTouchEnd, { passive: true })
  })

  onUnmounted(() => {
    window.removeEventListener('keydown', handleKeydown)
    window.removeEventListener('wheel', handleWheel)
    window.removeEventListener('touchstart', handleTouchStart)
    window.removeEventListener('touchend', handleTouchEnd)
  })

  return { currentSlide, goToSlide }
}
