<script setup lang="ts">
import type { Component } from "vue";
import { Eye, TrendingUp, Layers, Zap } from "lucide-vue-next";

defineProps<{ active: boolean }>();

interface Card {
  icon: Component;
  title: string;
  text: string;
}

const cards: Card[] = [
  {
    icon: Eye,
    title: "No ejecuto tareas a ciegas",
    text: "Siempre busco entender el objetivo detrás de cada cosa",
  },
  {
    icon: TrendingUp,
    title: "Pienso en escalabilidad desde el inicio",
    text: "No construyo para hoy, construyo para lo que viene",
  },
  {
    icon: Layers,
    title: "He desarrollado sistemas completos",
    text: "No solo partes aisladas, sino soluciones reales funcionando",
  },
  {
    icon: Zap,
    title: "Trabajo de forma autónoma",
    text: "Si algo se puede mejorar, lo propongo y lo ejecuto",
  },
];
</script>

<template>
  <section class="h-dvh flex items-center justify-center px-4 md:px-6">
    <div class="max-w-5xl mx-auto w-full">
      <h2
        class="fade-in text-2xl md:text-4xl font-bold text-center mb-2 md:mb-4"
        :class="{ visible: active }"
        style="transition-delay: 0.1s"
      >
        No solo desarrollo…
        <span class="gradient-text">entiendo lo que se quiere lograr.</span>
      </h2>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-6 mt-6 md:mt-14">
        <div
          v-for="(card, i) in cards"
          :key="i"
          class="fade-in glass-card p-3 md:p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
          :class="{ visible: active }"
          :style="{ transitionDelay: `${0.2 + i * 0.15}s` }"
        >
          <div
            class="w-8 h-8 md:w-10 md:h-10 rounded-lg gradient-bg flex items-center justify-center mb-2 md:mb-4"
          >
            <component :is="card.icon" class="w-5 h-5 text-black" />
          </div>
          <h3
            class="text-base md:text-lg font-semibold text-th-text mb-1 md:mb-2"
          >
            {{ card.title }}
          </h3>
          <p class="text-th-text-subtle text-sm leading-relaxed">
            {{ card.text }}
          </p>
        </div>
      </div>

      <p
        class="fade-in text-center text-th-text-dim mt-6 md:mt-12 text-sm italic"
        :class="{ visible: active }"
        style="transition-delay: 0.9s"
      >
        Prefiero hacer bien las cosas desde el inicio, que arreglarlas después.
      </p>
    </div>
  </section>
</template>
