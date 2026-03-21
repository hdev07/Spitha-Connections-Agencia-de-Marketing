<script setup lang="ts">
import { Rocket, MessageCircle } from "lucide-vue-next";

defineProps<{ active: boolean }>();
</script>

<template>
  <section
    class="h-dvh flex items-center justify-center px-4 md:px-6 text-center relative overflow-hidden"
  >
    <!-- Background glow -->
    <div
      class="absolute bottom-0 left-1/2 -translate-x-1/2 w-[500px] h-[500px] rounded-full bg-primary/5 blur-[100px] pointer-events-none"
    />

    <div class="relative z-10 max-w-2xl mx-auto">
      <div
        class="scale-up"
        :class="{ visible: active }"
        style="transition-delay: 0.1s"
      >
        <Rocket
          class="w-8 h-8 md:w-10 md:h-10 text-primary mx-auto mb-4 md:mb-6"
        />
      </div>

      <h2
        class="fade-in text-2xl md:text-5xl font-bold leading-tight mb-3 md:mb-4"
        :class="{ visible: active }"
        style="transition-delay: 0.25s"
      >
        No solo busco un trabajo
        <br />
        <span class="gradient-text"
          >Busco construir algo que valga la pena</span
        >
      </h2>

      <p
        class="fade-in text-th-text-dim mb-6 md:mb-10 text-base md:text-lg"
        :class="{ visible: active }"
        style="transition-delay: 0.5s"
      >
        Si conectamos en la forma de pensar, lo demás se construye.
      </p>

      <a
        href="mailto:hcruz0716@gmail.com"
        class="fade-in inline-flex items-center gap-2 gradient-bg text-black font-semibold px-8 py-3 md:px-10 md:py-4 rounded-xl glow hover:scale-105 transition-transform duration-300 text-base md:text-lg"
        :class="{ visible: active }"
        style="transition-delay: 0.7s"
      >
        <MessageCircle class="w-5 h-5" />
        Hablemos
      </a>
    </div>
  </section>
</template>
