<script setup lang="ts">
import type { Component } from "vue";
import { Play, ArrowRight, Trophy } from "lucide-vue-next";

defineProps<{ active: boolean }>();

interface Step {
  icon: Component;
  phase: string;
  title: string;
  text: string;
}

const steps: Step[] = [
  {
    icon: Play,
    phase: "Inicio",
    title: "Entender rápido cómo trabajan",
    text: "Adaptarme y empezar a aportar valor desde el día uno",
  },
  {
    icon: ArrowRight,
    phase: "Siguiente paso",
    title: "Proponer mejoras en procesos y arquitectura",
    text: "Participar en decisiones técnicas",
  },
  {
    icon: Trophy,
    phase: "Futuro",
    title: "Liderar soluciones completas",
    text: "Construir cosas más grandes dentro del equipo",
  },
];
</script>

<template>
  <section class="h-dvh flex items-center justify-center px-4 md:px-6">
    <div class="max-w-4xl mx-auto w-full">
      <h2
        class="fade-in text-2xl md:text-4xl font-bold text-center mb-6 md:mb-14"
        :class="{ visible: active }"
        style="transition-delay: 0.1s"
      >
        No vengo solo a trabajar…
        <span class="gradient-text">vengo a evolucionar</span>
      </h2>

      <div class="relative">
        <!-- Timeline line -->
        <div
          class="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-transparent"
        />

        <div class="space-y-6 md:space-y-16">
          <div
            v-for="(step, i) in steps"
            :key="i"
            class="fade-in relative flex flex-col md:flex-row items-center gap-3 md:gap-6"
            :class="[
              i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse',
              { visible: active },
            ]"
            :style="{ transitionDelay: `${0.2 + i * 0.25}s` }"
          >
            <!-- Content -->
            <div
              class="flex-1 md:text-right"
              :class="i % 2 !== 0 && 'md:text-left'"
            >
              <div
                class="glass-card p-4 md:p-6 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1"
              >
                <span
                  class="text-xs uppercase tracking-widest text-primary font-medium"
                  >{{ step.phase }}</span
                >
                <h3 class="text-lg font-semibold text-th-text mt-2">
                  {{ step.title }}
                </h3>
                <p class="text-th-text-subtle text-sm mt-1">{{ step.text }}</p>
              </div>
            </div>

            <!-- Center icon -->
            <div
              class="w-10 h-10 md:w-12 md:h-12 rounded-full gradient-bg flex items-center justify-center shrink-0 glow z-10"
            >
              <component :is="step.icon" class="w-5 h-5 text-black" />
            </div>

            <!-- Spacer -->
            <div class="flex-1 hidden md:block" />
          </div>
        </div>
      </div>

      <p
        class="fade-in text-center text-th-text-dim mt-6 md:mt-14 text-sm italic"
        :class="{ visible: active }"
        style="transition-delay: 1s"
      >
        Me interesa crecer dentro de un equipo, no estar solo ejecutando sin
        dirección.
      </p>
    </div>
  </section>
</template>
