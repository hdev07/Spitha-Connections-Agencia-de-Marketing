import { ref, computed } from 'vue'

export type Theme = 'dark' | 'light'

const theme = ref<Theme>('dark')

export function useTheme() {
  const isDark = computed(() => theme.value === 'dark')

  const applyTheme = (newTheme: Theme): void => {
    theme.value = newTheme
    document.documentElement.classList.toggle('light', newTheme === 'light')
  }

  const toggleTheme = (event?: MouseEvent): void => {
    const newTheme: Theme = theme.value === 'dark' ? 'light' : 'dark'

    const doc = document as unknown as Record<string, unknown>
    if (typeof doc.startViewTransition === 'function' && event) {
      const x = event.clientX
      const y = event.clientY
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      )

      const transition = (doc.startViewTransition as (cb: () => void) => { ready: Promise<void> })(() => {
        applyTheme(newTheme)
      })

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 500,
            easing: 'ease-in-out',
            pseudoElement: '::view-transition-new(root)',
          }
        )
      })
    } else {
      applyTheme(newTheme)
    }
  }

  return { theme, isDark, toggleTheme }
}
