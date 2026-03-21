<script setup lang="ts">
import { useSlideNavigation } from "./composables/useSlideNavigation";
import { useTheme } from "./composables/useTheme";
import { Sun, Moon } from "lucide-vue-next";
import HeroSection from "./components/HeroSection.vue";
import WhyMeSection from "./components/WhyMeSection.vue";
import ValueSection from "./components/ValueSection.vue";
import GrowthSection from "./components/GrowthSection.vue";
import ProposalSection from "./components/ProposalSection.vue";
import CtaSection from "./components/CtaSection.vue";

const slides = [
  "hero",
  "porque-yo",
  "valor",
  "crecimiento",
  "propuesta",
  "cierre",
];
const { currentSlide, goToSlide } = useSlideNavigation(slides.length);
const { isDark, toggleTheme } = useTheme();
</script>

<template>
  <div class="h-dvh overflow-hidden relative bg-th-bg">
    <!-- Slide container -->
    <div
      class="transition-transform duration-700 ease-in-out will-change-transform"
      :style="{ transform: `translateY(-${currentSlide * 100}dvh)` }"
    >
      <HeroSection :active="currentSlide === 0" />
      <WhyMeSection :active="currentSlide === 1" />
      <ValueSection :active="currentSlide === 2" />
      <GrowthSection :active="currentSlide === 3" />
      <ProposalSection :active="currentSlide === 4" />
      <CtaSection :active="currentSlide === 5" />
    </div>

    <!-- Theme toggle -->
    <button
      @click="toggleTheme($event)"
      class="fixed top-6 left-6 z-50 w-10 h-10 rounded-full bg-th-overlay flex items-center justify-center hover:bg-th-overlay-md transition-all duration-300 cursor-pointer border border-th-overlay-md hover:border-primary/30"
      aria-label="Cambiar tema"
    >
      <Sun v-if="isDark" class="w-5 h-5 text-primary" />
      <Moon v-else class="w-5 h-5 text-primary" />
    </button>

    <!-- Slide indicator dots -->
    <div
      class="fixed right-3 md:right-6 top-1/2 -translate-y-1/2 flex flex-col gap-2 md:gap-3 z-50"
    >
      <button
        v-for="(slide, i) in slides"
        :key="slide"
        @click="goToSlide(i)"
        class="w-2 h-2 md:w-2.5 md:h-2.5 rounded-full transition-all duration-500 cursor-pointer"
        :class="
          currentSlide === i
            ? 'gradient-bg glow scale-125'
            : 'bg-th-overlay-md hover:bg-th-overlay-heavy'
        "
        :aria-label="`Ir a slide ${i + 1}`"
      />
    </div>

    <!-- Navigation hint -->
    <div
      class="fixed bottom-6 left-1/2 -translate-x-1/2 text-sm text-th-text-faint z-50 hidden sm:flex items-center gap-2 transition-opacity duration-700"
      :class="
        currentSlide === 0 ? 'opacity-100' : 'opacity-0 pointer-events-none'
      "
    >
      <kbd
        class="px-2 py-0.5 rounded bg-th-overlay text-th-text-subtle text-xs font-mono"
        >W</kbd
      >
      <span>/</span>
      <kbd
        class="px-2 py-0.5 rounded bg-th-overlay text-th-text-subtle text-xs font-mono"
        >S</kbd
      >
      <span class="ml-1">para navegar</span>
    </div>

    <!-- Slide counter -->
    <div
      class="fixed bottom-3 right-3 md:bottom-6 md:right-6 text-[10px] md:text-xs text-th-text-ghost z-50 font-mono"
    >
      {{ String(currentSlide + 1).padStart(2, "0") }} /
      {{ String(slides.length).padStart(2, "0") }}
    </div>
  </div>
</template>
