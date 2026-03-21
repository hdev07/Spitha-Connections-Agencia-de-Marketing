<script setup lang="ts">
import type { Component } from "vue";
import {
  Brain,
  AlertTriangle,
  Settings,
  Minimize2,
  Target,
} from "lucide-vue-next";

defineProps<{ active: boolean }>();

interface Bullet {
  icon: Component;
  text: string;
}

const bullets: Bullet[] = [
  {
    icon: Brain,
    text: "Pienso como desarrollador, pero también como usuario y negocio",
  },
  { icon: AlertTriangle, text: "Detecto problemas antes de que escalen" },
  { icon: Settings, text: "Automatizo procesos innecesarios" },
  { icon: Minimize2, text: "Simplifico sistemas complejos" },
  { icon: Target, text: "Busco eficiencia en todo lo que hago" },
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
        Más allá del <span class="gradient-text">código</span>
      </h2>

      <p
        class="fade-in text-center text-th-text-subtle text-sm md:text-base mb-6 md:mb-12 max-w-lg mx-auto"
        :class="{ visible: active }"
        style="transition-delay: 0.2s"
      >
        No me veo solo como desarrollador. Me veo como alguien que mejora cómo
        funcionan las cosas.
      </p>

      <div class="space-y-2.5 md:space-y-4 max-w-xl mx-auto">
        <div
          v-for="(item, i) in bullets"
          :key="i"
          class="fade-in flex items-center gap-3 md:gap-4 glass-card p-3 md:p-4 hover:border-secondary/30 transition-all duration-300"
          :class="{ visible: active }"
          :style="{ transitionDelay: `${0.3 + i * 0.12}s` }"
        >
          <div
            class="w-9 h-9 rounded-lg bg-secondary/10 flex items-center justify-center shrink-0"
          >
            <component :is="item.icon" class="w-4.5 h-4.5 text-secondary" />
          </div>
          <p class="text-th-text-soft text-sm">{{ item.text }}</p>
        </div>
      </div>

      <p
        class="fade-in text-center mt-8 md:mt-14 text-base md:text-lg font-medium"
        :class="{ visible: active }"
        style="transition-delay: 1s"
      >
        No solo hago que funcione…
        <span class="gradient-text font-semibold">hago que tenga sentido.</span>
      </p>
    </div>
  </section>
</template>
