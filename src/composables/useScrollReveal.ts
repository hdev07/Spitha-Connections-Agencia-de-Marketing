import { onMounted, onUnmounted } from 'vue'

export function useScrollReveal(): void {
  let observer: IntersectionObserver | null = null

  onMounted(() => {
    const animatedElements = document.querySelectorAll(
      '.fade-in, .slide-left, .slide-right, .scale-up, .stagger-children'
    )

    observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.15 }
    )

    animatedElements.forEach((el) => observer!.observe(el))
  })

  onUnmounted(() => {
    if (observer) observer.disconnect()
  })
}
