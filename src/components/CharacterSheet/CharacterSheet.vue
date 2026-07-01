<script setup lang="ts">
import type { Character } from "@/models";

defineProps<{
  character?: Character;
}>();
</script>

<template>
  <div class="character-sheet">
    <header class="character-sheet__header">
      <h1 class="character-sheet__title">
        {{ character?.identity.name ?? "Karta postaci" }}
      </h1>
      <p v-if="character" class="character-sheet__subtitle">
        {{ character.identity.race }} {{ character.identity.class }} · Poziom
        {{ character.identity.level }}
      </p>
    </header>

    <main class="character-sheet__body">
      <section class="character-sheet__section" aria-label="Atrybuty">
        <h2>Atrybuty</h2>
        <p class="character-sheet__placeholder">Sekcja atrybutów</p>
      </section>

      <section class="character-sheet__section" aria-label="Umiejętności">
        <h2>Umiejętności</h2>
        <p class="character-sheet__placeholder">Sekcja umiejętności</p>
      </section>

      <section class="character-sheet__section" aria-label="Ekwipunek">
        <h2>Ekwipunek</h2>
        <p class="character-sheet__placeholder">Sekcja ekwipunku</p>
      </section>
    </main>
  </div>
</template>

<style lang="scss" scoped>
.character-sheet {
  max-width: 960px;
  margin: 0 auto;
  padding: 2rem 1.5rem;

  &__header {
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 2px solid var(--color-border);
  }

  &__title {
    margin: 0;
    font-size: 1.75rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  &__subtitle {
    margin: 0.5rem 0 0;
    color: var(--color-text-muted);
    font-size: 0.95rem;
  }

  &__body {
    display: grid;
    gap: 1.25rem;
  }

  &__section {
    padding: 1.25rem;
    border: 1px solid var(--color-border);
    border-radius: 8px;
    background: var(--color-surface);

    h2 {
      margin: 0 0 0.75rem;
      font-size: 0.85rem;
      font-weight: 600;
      text-transform: uppercase;
      letter-spacing: 0.08em;
      color: var(--color-text-muted);
    }
  }

  &__placeholder {
    margin: 0;
    color: var(--color-text-muted);
    font-size: 0.9rem;
    font-style: italic;
  }
}
</style>
