<script setup lang="ts">
import { ChevronDown, Code2, Sparkles } from "lucide-vue-next";

defineProps<{ active: boolean }>();
</script>

<template>
  <section
    class="h-dvh flex flex-col items-center justify-center px-4 md:px-6 text-center relative overflow-hidden"
  >
    <!-- Background glow -->
    <div
      class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"
    />

    <div class="relative z-10 max-w-3xl">
      <div
        class="fade-in flex items-center justify-center gap-2 mb-4 md:mb-6"
        :class="{ visible: active }"
        style="transition-delay: 0.1s"
      >
        <Code2 class="w-5 h-5 text-primary" />
        <span class="text-sm text-th-text-subtle tracking-widest uppercase"
          >Full Stack Developer</span
        >
        <Sparkles class="w-5 h-5 text-secondary" />
      </div>

      <h1
        class="fade-in text-3xl md:text-6xl font-bold leading-tight mb-4 md:mb-6"
        :class="{ visible: active }"
        style="transition-delay: 0.2s"
      >
        Construyo productos que funcionan…
        <span class="gradient-text"> y que escalan.</span>
      </h1>

      <p
        class="fade-in text-base md:text-xl text-th-text-muted mb-3 md:mb-4 max-w-2xl mx-auto"
        :class="{ visible: active }"
        style="transition-delay: 0.4s"
      >
        Soy <span class="text-th-text font-medium">Alejandro Cruz</span>, Full
        Stack Developer. No me enfoco solo en código, me enfoco en resolver
        problemas reales y construir soluciones que tengan sentido.
      </p>

      <p
        class="fade-in text-sm text-th-text-faint mb-6 md:mb-10 italic"
        :class="{ visible: active }"
        style="transition-delay: 0.6s"
      >
        Esta no es una presentación… es una forma de mostrar cómo pienso y cómo
        trabajo.
      </p>

      <div
        class="fade-in"
        :class="{ visible: active }"
        style="transition-delay: 0.8s"
      >
        <ChevronDown class="w-6 h-6 text-primary mx-auto animate-bounce" />
      </div>

      <p
        class="fade-in text-sm text-th-text-faint mb-6 md:mb-10 italic"
        :class="{ visible: active }"
        style="transition-delay: 1s"
      >
        Diseñado y desarrollado por mí
      </p>
    </div>
  </section>
</template>
