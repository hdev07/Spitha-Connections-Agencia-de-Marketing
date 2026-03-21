<script setup lang="ts">
import type { Component } from "vue";
import { Boxes, Clock, Shield, Repeat, Workflow } from "lucide-vue-next";

defineProps<{ active: boolean }>();

interface Benefit {
  icon: Component;
  text: string;
}

const benefits: Benefit[] = [
  { icon: Clock, text: "Menos tiempo de desarrollo por proyecto" },
  { icon: Shield, text: "Mayor consistencia entre entregables" },
  { icon: Boxes, text: "Escalabilidad real del equipo" },
  { icon: Repeat, text: "Menos retrabajo" },
];
</script>

<template>
  <section class="h-dvh flex items-center justify-center px-4 md:px-6 relative">
    <div class="absolute inset-0 bg-th-bg-alt" />

    <div class="relative z-10 max-w-4xl mx-auto w-full">
      <h2
        class="fade-in text-2xl md:text-4xl font-bold text-center mb-2 md:mb-4"
        :class="{ visible: active }"
        style="transition-delay: 0.1s"
      >
        Cómo haría todo
        <span class="gradient-text">más rápido (y mejor)</span>
      </h2>

      <p
        class="fade-in text-center text-th-text-subtle text-sm md:text-base mb-6 md:mb-12 max-w-lg mx-auto"
        :class="{ visible: active }"
        style="transition-delay: 0.2s"
      >
        Algo que implementaría desde el inicio sería mejorar la base sobre la
        que se construyen los proyectos.
      </p>

      <!-- Main proposal card -->
      <div
        class="scale-up glass-card p-5 md:p-8 mb-6 md:mb-10 border-primary/20 text-center"
        :class="{ visible: active }"
        style="transition-delay: 0.35s"
      >
        <div
          class="w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl gradient-bg flex items-center justify-center mx-auto mb-3 md:mb-5 glow"
        >
          <Workflow class="w-5 h-5 md:w-7 md:h-7 text-black" />
        </div>
        <h3 class="text-lg font-bold text-th-text mb-1 md:mb-2">Propuesta</h3>
        <p class="text-th-text-muted leading-relaxed">
          Crear una base reutilizable de componentes y lógica compartida
          <span class="text-primary">(frontend + backend)</span>
        </p>
      </div>

      <!-- Benefits grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4">
        <div
          v-for="(b, i) in benefits"
          :key="i"
          class="fade-in flex items-center gap-3 glass-card p-3 md:p-4 hover:border-secondary/30 transition-all duration-300"
          :class="{ visible: active }"
          :style="{ transitionDelay: `${0.5 + i * 0.12}s` }"
        >
          <component :is="b.icon" class="w-5 h-5 text-secondary shrink-0" />
          <span class="text-th-text-soft text-sm">{{ b.text }}</span>
        </div>
      </div>

      <p
        class="fade-in text-center mt-5 md:mt-8 text-base md:text-lg font-medium"
        :class="{ visible: active }"
        style="transition-delay: 1s"
      >
        Mi enfoque no es solo trabajar en proyectos…
        <span class="gradient-text font-semibold"
          >es mejorar cómo se hacen.</span
        >
      </p>
    </div>
  </section>
</template>
